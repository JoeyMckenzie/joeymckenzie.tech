use laravel::prelude::*;
use laravel::view::View;

use crate::models::Post;

pub async fn show() -> laravel::Result<View> {
    let posts = Post::published().with(Post::tags).get().await?;

    Ok(view(
        "feeds.rss",
        data! {
            title => laravel::config().app.name.clone(),
            description => "Writing about software, mostly.",
            posts,
        },
    )
    .with_header("content-type", "application/rss+xml; charset=utf-8"))
}
