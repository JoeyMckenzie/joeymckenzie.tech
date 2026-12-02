mod handle_inertia_requests;

use laravel::http::{Method, Next, middleware};
use laravel::prelude::*;

pub use handle_inertia_requests::HandleInertiaRequests;

/// Permanently redirects `/blog/<slug>/` to `/blog/<slug>`, keeping the query string. The Astro and Next.js
/// sites linked every page with a trailing slash, and the router would otherwise serve both URLs.
#[middleware]
pub async fn remove_trailing_slash(request: Request, next: Next) -> Response {
    let path = request.path();
    if !matches!(*request.method(), Method::GET | Method::HEAD) || path == "/" || !path.ends_with('/') {
        return next.run(request).await;
    }

    let full_url = request.full_url();
    let query = full_url.find('?').map_or("", |at| &full_url[at..]);
    Redirect::to(format!("{}{query}", path.trim_end_matches('/')))
        .permanent()
        .into_response()
}
