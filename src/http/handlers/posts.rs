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
    // Locally a draft or scheduled post renders at its URL, so it can be read while it's written. Lists, feeds, and
    // the sitemap stay on `Post::published()` everywhere.
    let posts = if laravel::config().app.env.is_local() {
        Post::query()
    } else {
        Post::published()
    };
    let post = posts
        .filter(Post::slug.eq(&slug))
        .with(Post::tags)
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let (older, newer) = match post.published_at {
        Some(published_at) => (
            Post::published()
                .filter(Post::published_at.lt(published_at))
                .first()
                .await?,
            Post::query()
                .filter(Post::published_at.is_past())
                .filter(Post::published_at.gt(published_at))
                .order_by(Post::published_at.asc())
                .first()
                .await?,
        ),
        // A draft has no place in the timeline yet.
        None => (None, None),
    };

    head::merge(&post);

    Ok(inertia::render(
        "posts/show",
        props! { body => post.html.clone(), older, newer, post },
    ))
}
