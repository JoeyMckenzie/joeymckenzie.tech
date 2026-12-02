pub mod source;

use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{Post, Tag};

/// The blog's search box and tag chips, read from the query string so filtered views are shareable links. The
/// names match the old site's `?tag=` and `?search=` links.
#[laravel::query]
#[derive(Serialize)]
pub struct PostFilters {
    tag: Option<String>,
    #[default]
    #[validate(max_length(100))]
    search: String,
}

pub async fn index(Query(filters): Query<PostFilters>) -> laravel::Result<Page> {
    let mut posts = Post::published().with(Post::tags);
    if let Some(tag) = &filters.tag {
        posts = posts.has_where(Post::tags, Tag::slug.eq(tag));
    }
    let search = filters.search.trim();
    if !search.is_empty() {
        posts = posts.filter(Post::title.contains(search) | Post::description.contains(search));
    }
    let posts = posts.get().await?;

    let tags = Tag::query()
        .has_where(Tag::posts, Post::published_at.is_past())
        .with_count(Tag::posts.query(|posts| posts.filter(Post::published_at.is_past())))
        .order_by(Tag::slug)
        .get()
        .await?;

    head::merge(match &filters.tag {
        Some(tag) => Head::new()
            .title(format!("Posts tagged {tag}"))
            .description(format!("Everything I've written about {tag}.")),
        None => Head::new()
            .title("Blog")
            .description("Everything I've written, newest first."),
    });

    Ok(inertia::render("posts/index", props! { posts, tags, filters }))
}

pub async fn show(Params(slug): Params<String>) -> laravel::Result<Page> {
    let post = Post::published()
        .filter(Post::slug.eq(&slug))
        .with(Post::tags)
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let older = Post::published()
        .filter(Post::published_at.lt(post.published_at))
        .first()
        .await?;
    let newer = Post::query()
        .filter(Post::published_at.is_past())
        .filter(Post::published_at.gt(post.published_at))
        .order_by(Post::published_at.asc())
        .first()
        .await?;

    head::merge(&post);

    Ok(inertia::render(
        "posts/show",
        props! { body => post.html.clone(), older, newer, post },
    ))
}
