use laravel::model::create;
use laravel::testing::prelude::*;
use laravel::time::Timestamp;

use app::models::{Post, Tag};

#[laravel::test]
async fn the_feed_lists_published_posts_with_the_old_sites_guids(app: Application) -> laravel::Result<()> {
    let published_at: Timestamp = "2025-02-13T00:00:00Z".parse()?;
    let post = create!(Post::factory() {
        slug: "sharing-types",
        title: "Types & PHPStan",
        published_at: published_at,
    })
    .await?;
    post.tags()
        .attach(&create!(Tag::factory() { slug: "php" }).await?)
        .await?;
    create!(Post::factory().draft() { slug: "unfinished", title: "A draft" }).await?;

    app.get("/rss.xml")
        .await
        .assert_ok()
        .assert_header("content-type", "application/rss+xml; charset=utf-8")
        .assert_see("<title>Types &amp; PHPStan</title>")
        .assert_see("<link>http://localhost/blog/sharing-types</link>")
        .assert_see(r#"<guid isPermaLink="false">http://localhost/blog/sharing-types/</guid>"#)
        .assert_see("<pubDate>Thu, 13 Feb 2025 00:00:00 +0000</pubDate>")
        .assert_see("<category>php</category>")
        .assert_dont_see("A draft");

    Ok(())
}

#[laravel::test]
async fn every_page_advertises_the_feed(app: Application) {
    app.get("/now").await.assert_head().link("alternate", "/rss.xml");
}

#[laravel::test]
async fn the_sitemap_lists_pages_published_posts_and_their_tags(app: Application) -> laravel::Result<()> {
    let post =
        create!(Post::factory() { slug: "published", published_at: "2025-02-13T00:00:00Z".parse::<Timestamp>()? })
            .await?;
    let draft = create!(Post::factory().draft() { slug: "unfinished" }).await?;
    post.tags()
        .attach(&create!(Tag::factory() { slug: "rust" }).await?)
        .await?;
    draft
        .tags()
        .attach(&create!(Tag::factory() { slug: "secret" }).await?)
        .await?;

    app.get("/sitemap.xml")
        .await
        .assert_ok()
        .assert_header("content-type", "application/xml; charset=utf-8")
        .assert_see("<loc>http://localhost/colophon</loc>")
        .assert_see("<loc>http://localhost/blog/published</loc><lastmod>2025-02-13</lastmod>")
        .assert_see("<loc>http://localhost/blog?tag=rust</loc>")
        .assert_dont_see("unfinished")
        .assert_dont_see("secret");

    Ok(())
}

#[laravel::test]
async fn robots_points_crawlers_at_the_sitemap(app: Application) {
    app.get("/robots.txt")
        .await
        .assert_ok()
        .assert_see("Sitemap: http://localhost/sitemap.xml");
}
