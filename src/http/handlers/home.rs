use laravel::inertia::{self, Page, props};

use crate::models::Post;

const RECENT_POSTS: u64 = 3;

pub async fn show() -> laravel::Result<Page> {
    let posts = Post::published().with(Post::tags).limit(RECENT_POSTS).get().await?;

    Ok(inertia::render("home", props! { posts }))
}
