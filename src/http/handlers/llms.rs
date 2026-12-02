use std::fmt::Write;

use laravel::url;

use crate::models::Post;

/// An [llms.txt](https://llmstxt.org) index of the site, linking each post's markdown source.
pub async fn show() -> laravel::Result<String> {
    let posts = Post::published().get().await?;
    let mut body = format!(
        "# {}\n\n> Writing about software, mostly.\n\nWritten by Joey McKenzie. Every post below links to its markdown source; \
         the rendered page is at the same path without `/index.md`.\n\n## Posts\n\n",
        laravel::config().app.name
    );

    for post in posts {
        let source = url::to(&format!("/blog/{}/index.md", post.slug));
        writeln!(body, "- [{}]({source}): {}", post.title, post.description)?;
    }

    Ok(body)
}
