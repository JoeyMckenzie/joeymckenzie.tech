pub mod source;

use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::Post;

pub async fn index() -> laravel::Result<Page> {
    let posts = Post::published().with(Post::tags).get().await?;

    head::merge(
        Head::new()
            .title("Blog")
            .description("Everything I've written, newest first."),
    );

    Ok(inertia::render("posts/index", props! { posts }))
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
