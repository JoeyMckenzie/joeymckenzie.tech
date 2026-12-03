use laravel::storage;
use laravel::testing::prelude::*;
use serde_json::json;

use app::models::{Post, Tag};

fn entry(slug: &str, tags: &[&str], draft: bool) -> serde_json::Value {
    json!({
        "slug": slug,
        "title": format!("Title of {slug}"),
        "description": "A description.",
        "published_on": "2025-02-13",
        "hero_image": "/images/blog/hero.webp",
        "hero_width": 1200,
        "hero_height": 630,
        "tags": tags,
        "draft": draft,
        "reading_minutes": 4,
        "markdown": "![Diagram](/images/blog/diagram.png)",
        "html": "<p><img src=\"/images/blog/diagram.png\" alt=\"Diagram\"></p>",
    })
}

fn write_content(dir: &std::path::Path, entries: &serde_json::Value) {
    std::fs::create_dir_all(dir.join("images/blog")).unwrap();
    std::fs::write(dir.join("images/blog/hero.webp"), b"hero").unwrap();
    std::fs::write(dir.join("images/blog/diagram.png"), b"diagram").unwrap();
    std::fs::write(dir.join("posts.json"), entries.to_string()).unwrap();
}

fn import_args(dir: &std::path::Path) -> [String; 5] {
    [
        "posts:import".to_owned(),
        "--manifest".to_owned(),
        dir.join("posts.json").display().to_string(),
        "--images".to_owned(),
        dir.join("images").display().to_string(),
    ]
}

#[laravel::test]
async fn importing_loads_posts_and_points_images_at_the_public_disk(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;
    let dir = tempfile::tempdir()?;
    write_content(
        dir.path(),
        &json!([
            entry("first", &["rust", "laravel"], false),
            entry("unfinished", &[], true)
        ]),
    );

    app.command_args(import_args(dir.path())).await.assert_successful();

    disk.assert_exists("images/blog/hero.webp").await;
    disk.assert_exists("images/blog/diagram.png").await;
    let hero_url = disk.url("images/blog/hero.webp").await?;
    let diagram_url = disk.url("images/blog/diagram.png").await?;

    let post = Post::query()
        .with(Post::tags)
        .filter(Post::slug.eq("first"))
        .first()
        .await?
        .unwrap();
    assert_eq!(post.hero_image.as_deref(), Some(hero_url.as_str()));
    assert_eq!((post.hero_width, post.hero_height), (Some(1200), Some(630)));
    assert!(post.html.contains(&format!("src=\"{diagram_url}\"")), "{}", post.html);
    assert_eq!(
        post.published_at.map(|at| at.to_string()).as_deref(),
        Some("2025-02-13T00:00:00Z")
    );
    let mut tags: Vec<_> = post.tags.iter().map(|tag| tag.slug.clone()).collect();
    tags.sort();
    assert_eq!(tags, ["laravel", "rust"]);

    let draft = Post::query()
        .filter(Post::slug.eq("unfinished"))
        .first()
        .await?
        .unwrap();
    assert_eq!(draft.published_at, None);

    Ok(())
}

#[laravel::test]
async fn reimporting_updates_posts_and_removes_ones_deleted_from_content(app: Application) -> laravel::Result<()> {
    storage::fake("public")?;
    let dir = tempfile::tempdir()?;
    write_content(
        dir.path(),
        &json!([entry("kept", &["rust"], false), entry("deleted", &["zig"], false)]),
    );
    app.command_args(import_args(dir.path())).await.assert_successful();

    let mut kept = entry("kept", &["laravel"], false);
    kept["title"] = json!("A better title");
    write_content(dir.path(), &json!([kept]));
    app.command_args(import_args(dir.path()))
        .await
        .assert_successful()
        .assert_output_contains("removed 1 posts");

    let posts = Post::query().with(Post::tags).get().await?;
    assert_eq!(posts.len(), 1);
    assert_eq!(posts[0].title, "A better title");
    assert_eq!(
        posts[0].tags.iter().map(|tag| tag.slug.as_str()).collect::<Vec<_>>(),
        ["laravel"]
    );
    let mut tags: Vec<String> = Tag::query().pluck(Tag::slug).await?;
    tags.sort();
    assert_eq!(tags, ["laravel"], "tags no post uses are removed");

    Ok(())
}
