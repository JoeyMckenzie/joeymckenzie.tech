use laravel::prelude::*;

use crate::models::Post;

/// A published post's markdown file, frontmatter and all, for readers who'd rather `curl` it.
pub async fn show(Params(slug): Params<String>) -> laravel::Result<Response> {
    let post = Post::published()
        .filter(Post::slug.eq(&slug))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    Ok(post
        .markdown
        .into_response()
        .with_header("content-type", "text/markdown; charset=utf-8"))
}
