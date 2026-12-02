use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

use crate::models::{Post, Tag};

pub async fn show(tag: Tag) -> laravel::Result<Page> {
    let posts = Post::published()
        .has_where(Post::tags, Tag::id.eq(tag.id))
        .with(Post::tags)
        .get()
        .await?;

    head::merge(
        Head::new()
            .title(format!("Posts tagged {}", tag.slug))
            .description(format!("Everything I've written about {}.", tag.slug)),
    );

    Ok(inertia::render("tags/show", props! { tag, posts }))
}
