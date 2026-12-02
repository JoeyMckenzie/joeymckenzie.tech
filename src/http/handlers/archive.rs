use laravel::inertia::{self, Page, props};

use crate::models::Post;

pub async fn index() -> laravel::Result<Page> {
    let posts = Post::published().get().await?;

    Ok(inertia::render("archive", props! { posts }))
}
