use std::path::PathBuf;

use laravel::console::{Console, command};

use crate::content;

/// Load the posts `npm run content:build` rendered into the database and upload their images. Runs on every deploy.
#[command("posts:import")]
async fn import_posts(
    /// The manifest `npm run content:build` writes.
    #[arg(long, default_value = content::MANIFEST)]
    manifest: PathBuf,
    /// The directory holding the images posts reference as `/images/...`.
    #[arg(long, default_value = content::IMAGES)]
    images: PathBuf,
    console: &mut Console,
) -> laravel::Result<()> {
    let imported = content::import(&manifest, &images).await?;

    console.line(format!(
        "Imported {} posts and {} images; removed {} posts no longer in content/.",
        imported.posts, imported.images, imported.removed
    ));

    Ok(())
}
