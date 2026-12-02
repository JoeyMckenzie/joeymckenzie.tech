use laravel::model::create;
use laravel::testing::prelude::*;

use app::models::Post;

#[laravel::test]
async fn trailing_slash_urls_from_the_old_site_redirect_permanently(app: Application) {
    app.get("/blog/migrating-to-astro/")
        .await
        .assert_status(301)
        .assert_header("location", "/blog/migrating-to-astro");
    app.get("/now/?ref=feed")
        .await
        .assert_status(301)
        .assert_header("location", "/now?ref=feed");
    app.get("/").await.assert_ok();
}

#[laravel::test]
async fn a_post_serves_its_markdown_source(app: Application) -> laravel::Result<()> {
    create!(Post::factory() { slug: "sharing-types", markdown: "---\ntitle: \"Hi\"\n---\n\n# Hello\n" }).await?;
    create!(Post::factory().draft() { slug: "unfinished" }).await?;

    app.get("/blog/sharing-types/index.md")
        .await
        .assert_ok()
        .assert_header("content-type", "text/markdown; charset=utf-8")
        .assert_see("---\ntitle: \"Hi\"\n---\n\n# Hello\n");
    app.get("/blog/unfinished/index.md").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn llms_txt_links_each_published_posts_source(app: Application) -> laravel::Result<()> {
    create!(Post::factory() { slug: "sharing-types", title: "Sharing types", description: "Statically analyzed." })
        .await?;
    create!(Post::factory().draft() { slug: "unfinished", title: "A draft" }).await?;

    app.get("/llms.txt")
        .await
        .assert_ok()
        .assert_see("- [Sharing types](http://localhost/blog/sharing-types/index.md): Statically analyzed.")
        .assert_dont_see("A draft");

    Ok(())
}
