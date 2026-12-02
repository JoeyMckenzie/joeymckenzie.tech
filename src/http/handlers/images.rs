use laravel::prelude::*;
use laravel::storage;

/// Sends `/images/...`, where posts' markdown and the old sites put images, to where `posts:import` uploaded them
/// on the public disk: `/storage/images/...` locally, the R2 bucket on Laravel Cloud. Temporary rather than
/// permanent, because browsers cache a 301 indefinitely and the bucket's domain could change.
pub async fn show(Params(path): Params<String>) -> laravel::Result<Redirect> {
    if path.split('/').any(|segment| segment.is_empty() || segment == "..") {
        return Err(laravel::abort(404));
    }

    let url = storage::disk("public")?.url(&format!("images/{path}")).await?;

    Ok(Redirect::to(url))
}
