use laravel::model::create;
use laravel::testing::prelude::*;
use laravel::time::{Timestamp, ToSpan};

use app::models::{Post, Tag};

#[laravel::test]
async fn the_blog_lists_published_posts_newest_first_without_drafts(app: Application) -> laravel::Result<()> {
    let older = create!(Post::factory() { slug: "older", published_at: laravel::now() - 30.days() }).await?;
    let newer = create!(Post::factory() { slug: "newer", published_at: laravel::now() - 1.day() }).await?;
    create!(Post::factory().draft() { slug: "draft" }).await?;
    create!(Post::factory() { slug: "scheduled", published_at: laravel::now() + 1.day() }).await?;

    app.get("/blog")
        .await
        .assert_ok()
        .assert_inertia()
        .component("posts/index")
        .has_count("posts", 2)
        .equals("posts.0.slug", newer.slug)
        .equals("posts.1.slug", older.slug)
        .missing("posts.0.html")
        .missing("posts.0.markdown");

    Ok(())
}

#[laravel::test]
async fn a_post_renders_its_body_tags_and_article_metadata(app: Application) -> laravel::Result<()> {
    let published_at: Timestamp = "2025-02-13T00:00:00Z".parse()?;
    let post = create!(Post::factory() {
        slug: "sharing-types",
        title: "Sharing types with PHPStan",
        description: "Statically analyzed PHP.",
        html: "<p>Hello from the database.</p>",
        hero_image: "https://images.example.com/hero.webp",
        published_at: published_at,
    })
    .await?;
    let tag = create!(Tag::factory() { slug: "php" }).await?;
    post.tags().attach(&tag).await?;

    let response = app.get("/blog/sharing-types").await;

    response
        .assert_ok()
        .assert_inertia()
        .component("posts/show")
        .equals("body", "<p>Hello from the database.</p>")
        .equals("post.title", "Sharing types with PHPStan")
        .equals("post.tags.0.slug", "php");
    response
        .assert_head()
        .title("Sharing types with PHPStan · joeymckenzie.tech")
        .meta("description", "Statically analyzed PHP.")
        .meta("og:type", "article")
        .meta("og:image", "https://images.example.com/hero.webp")
        .link("canonical", "http://localhost/blog/sharing-types")
        .schema("BlogPosting");

    Ok(())
}

#[laravel::test]
async fn drafts_and_unknown_posts_are_not_found(app: Application) -> laravel::Result<()> {
    create!(Post::factory().draft() { slug: "work-in-progress" }).await?;

    app.get("/blog/work-in-progress").await.assert_not_found();
    app.get("/blog/never-written").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn a_tag_lists_only_its_published_posts(app: Application) -> laravel::Result<()> {
    let rust = create!(Tag::factory() { slug: "rust" }).await?;
    let tagged = Post::factory().create().await?;
    let draft = Post::factory().draft().create().await?;
    Post::factory().create().await?;
    tagged.tags().attach(&rust).await?;
    draft.tags().attach(&rust).await?;

    app.get("/tags/rust")
        .await
        .assert_ok()
        .assert_inertia()
        .component("tags/show")
        .equals("tag.slug", "rust")
        .has_count("posts", 1)
        .equals("posts.0.slug", tagged.slug);

    Ok(())
}

#[laravel::test]
async fn home_shows_the_three_most_recent_posts(app: Application) -> laravel::Result<()> {
    Post::factory().count(7).create().await?;

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("home")
        .has_count("posts", 3);

    Ok(())
}

#[laravel::test]
async fn the_archive_lists_every_published_post_without_drafts(app: Application) -> laravel::Result<()> {
    Post::factory().count(4).create().await?;
    create!(Post::factory().draft() { slug: "draft" }).await?;

    app.get("/archive")
        .await
        .assert_ok()
        .assert_inertia()
        .component("archive")
        .has_count("posts", 4);

    Ok(())
}

#[laravel::test]
async fn a_post_links_its_published_neighbors(app: Application) -> laravel::Result<()> {
    create!(Post::factory() { slug: "oldest", published_at: laravel::now() - 30.days() }).await?;
    create!(Post::factory() { slug: "middle", published_at: laravel::now() - 20.days() }).await?;
    create!(Post::factory() { slug: "newest", published_at: laravel::now() - 10.days() }).await?;
    // Neither is a neighbor: one is unpublished, the other isn't out yet.
    create!(Post::factory().draft() { slug: "draft" }).await?;
    create!(Post::factory() { slug: "scheduled", published_at: laravel::now() + 1.day() }).await?;

    app.get("/blog/middle")
        .await
        .assert_inertia()
        .equals("older.slug", "oldest")
        .equals("newer.slug", "newest");

    app.get("/blog/newest")
        .await
        .assert_inertia()
        .equals("older.slug", "middle")
        .satisfies("newer", |newer: Option<String>| newer.is_none());

    Ok(())
}
