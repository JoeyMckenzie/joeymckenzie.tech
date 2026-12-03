//! Loads the manifest that `npm run content:build` renders from `content/blog/` into Postgres, and uploads the
//! images posts reference to the `public` disk. Locally that disk is `storage/app/public`; on Laravel Cloud the
//! R2 bucket attached as `public` replaces it, so the same import puts images in R2.

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use laravel::model::create;
use laravel::prelude::*;
use laravel::storage;
use laravel::time::Timestamp;
use serde::Deserialize;

use crate::models::{Post, Tag};

pub const MANIFEST: &str = "bootstrap/content/posts.json";
pub const IMAGES: &str = "content/images";

/// One post as `scripts/build-content.ts` writes it.
#[derive(Debug, Deserialize)]
pub struct Entry {
    pub slug: String,
    pub title: String,
    pub description: String,
    pub published_on: String,
    pub hero_image: Option<String>,
    #[serde(default)]
    pub hero_width: Option<i32>,
    #[serde(default)]
    pub hero_height: Option<i32>,
    pub tags: Vec<String>,
    pub draft: bool,
    pub reading_minutes: i32,
    pub markdown: String,
    pub html: String,
}

#[derive(Debug, Default, PartialEq, Eq)]
pub struct Imported {
    pub posts: usize,
    pub images: usize,
    pub removed: u64,
}

pub async fn import(manifest: &Path, images: &Path) -> laravel::Result<Imported> {
    let entries: Vec<Entry> = serde_json::from_slice(
        &tokio::fs::read(manifest)
            .await
            .with_context(|| format!("reading {}; run `npm run content:build` first", manifest.display()))?,
    )?;
    let image_urls = upload_images(images).await?;

    for entry in &entries {
        save(entry, &image_urls).await?;
    }

    let slugs: Vec<&str> = entries.iter().map(|entry| entry.slug.as_str()).collect();
    let removed = Post::query().filter(Post::slug.is_not_in(slugs)).delete().await?;
    Tag::query().doesnt_have(Tag::posts).delete().await?;

    tracing::info!(
        posts = entries.len(),
        images = image_urls.len(),
        removed,
        "Posts imported"
    );

    Ok(Imported {
        posts: entries.len(),
        images: image_urls.len(),
        removed,
    })
}

async fn save(entry: &Entry, image_urls: &BTreeMap<String, String>) -> laravel::Result<()> {
    let published_at = if entry.draft {
        None
    } else {
        Some(
            format!("{}T00:00:00Z", entry.published_on)
                .parse::<Timestamp>()
                .with_context(|| format!("{} has an invalid date", entry.slug))?,
        )
    };
    let hero_image = entry
        .hero_image
        .as_ref()
        .map(|path| image_urls.get(path).cloned().unwrap_or_else(|| path.clone()));

    let post = Post::update_or_create(
        Post::slug.eq(&entry.slug),
        create!(Post {
            title: &entry.title,
            description: &entry.description,
            hero_image: hero_image,
            hero_width: entry.hero_width,
            hero_height: entry.hero_height,
            reading_minutes: entry.reading_minutes,
            markdown: &entry.markdown,
            html: link_images(&entry.html, image_urls),
            published_at: published_at,
            ..
        }),
    )
    .await?;

    let mut tag_ids = Vec::with_capacity(entry.tags.len());
    for slug in &entry.tags {
        let tag = Tag::first_or_create(Tag::slug.eq(slug), create!(Tag { .. })).await?;
        tag_ids.push(tag.id);
    }
    post.tags().sync(&tag_ids).await?;

    Ok(())
}

/// Points every `src="/images/..."` in a post's HTML at the uploaded image's URL.
fn link_images(html: &str, image_urls: &BTreeMap<String, String>) -> String {
    image_urls.iter().fold(html.to_owned(), |html, (path, url)| {
        html.replace(&format!("\"{path}\""), &format!("\"{url}\""))
    })
}

/// Uploads each file under `images` that the disk doesn't have yet, keyed by its path as posts write it
/// (`/images/blog/hero.webp`), and returns where each one is served from.
async fn upload_images(images: &Path) -> laravel::Result<BTreeMap<String, String>> {
    let disk = storage::disk("public")?;
    let mut urls = BTreeMap::new();

    for file in files_under(images).await? {
        let relative = file.strip_prefix(images)?.to_string_lossy().replace('\\', "/");
        let key = format!("images/{relative}");

        if !disk.exists(&key).await? {
            disk.put(&key, tokio::fs::read(&file).await?).await?;
            tracing::debug!(image = key, "Image uploaded");
        }
        urls.insert(format!("/{key}"), disk.url(&key).await?);
    }

    Ok(urls)
}

async fn files_under(root: &Path) -> laravel::Result<Vec<PathBuf>> {
    let mut files = Vec::new();
    let mut pending = vec![root.to_path_buf()];

    if !tokio::fs::try_exists(root).await? {
        return Ok(files);
    }

    while let Some(dir) = pending.pop() {
        let mut entries = tokio::fs::read_dir(&dir).await?;
        while let Some(entry) = entries.next_entry().await? {
            if entry.file_type().await?.is_dir() {
                pending.push(entry.path());
            } else {
                files.push(entry.path());
            }
        }
    }

    Ok(files)
}
