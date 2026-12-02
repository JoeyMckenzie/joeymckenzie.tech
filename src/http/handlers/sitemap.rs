use laravel::prelude::*;
use laravel::view::View;

use crate::models::{Post, Tag};

/// Pages without a model behind them. Keep in step with `src/routes/web.rs`.
const PAGES: [&str; 7] = ["/", "/blog", "/archive", "/now", "/uses", "/cv", "/colophon"];

pub async fn show() -> laravel::Result<View> {
    let posts = Post::published().get().await?;
    let tags = Tag::query()
        .has_where(Tag::posts, Post::published_at.is_past())
        .order_by(Tag::slug)
        .get()
        .await?;

    Ok(view("feeds.sitemap", data! { pages => PAGES, posts, tags })
        .with_header("content-type", "application/xml; charset=utf-8"))
}
