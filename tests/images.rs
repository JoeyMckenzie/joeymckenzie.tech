use laravel::storage;
use laravel::testing::prelude::*;

#[laravel::test]
async fn old_image_paths_redirect_to_the_public_disk(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;
    let url = disk.url("images/blog/rust-htmx-askama/htmx_meme.jpg").await?;

    app.get("/images/blog/rust-htmx-askama/htmx_meme.jpg")
        .await
        .assert_status(302)
        .assert_header("location", &url);

    Ok(())
}

#[laravel::test]
async fn image_paths_that_climb_out_of_images_are_not_found(app: Application) -> laravel::Result<()> {
    storage::fake("public")?;

    app.get("/images/blog/../../.env").await.assert_not_found();

    Ok(())
}
