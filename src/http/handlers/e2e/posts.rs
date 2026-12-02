use laravel::model::create;
use laravel::prelude::*;
use laravel::time::Timestamp;

use crate::models::{Post, Tag};

#[laravel::input]
#[validate(anyone)]
pub struct NewPost {
    #[validate(required, regex(r"\A[a-z0-9-]+\z"))]
    slug: String,
    #[validate(required, max_length(255))]
    title: String,
    #[serde(default)]
    description: Option<String>,
    /// Markdown already rendered to HTML, as `npm run content:build` would.
    #[serde(default)]
    html: Option<String>,
    #[serde(default)]
    tags: Vec<String>,
    /// When the post went out; leave it out for a draft.
    published_at: Option<Timestamp>,
}

/// Creates a post from the factory with the given fields and tags.
pub async fn store(Valid(form): Valid<NewPost>) -> laravel::Result<Json<Post>> {
    let (slug, title) = (form.slug, form.title);
    let mut factory = Post::factory()
        .draft()
        .state(move |post, _| post.slug(&slug).title(&title));
    if let Some(published_at) = form.published_at {
        factory = factory.state(move |post, _| post.published_at(published_at));
    }
    if let Some(description) = form.description {
        factory = factory.state(move |post, _| post.description(&description));
    }
    if let Some(html) = form.html {
        factory = factory.state(move |post, _| post.html(&html));
    }

    let post = factory.create().await?;

    for slug in &form.tags {
        let tag = Tag::first_or_create(Tag::slug.eq(slug), create!(Tag { .. })).await?;
        post.tags().attach(&tag).await?;
    }

    Ok(Json(post))
}
