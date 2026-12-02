use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::e2e;

/// Test fixtures for the Playwright suite. `src/app.rs` registers them only when `APP_ENV` is `e2e`.
pub fn routes(route: &mut Router) {
    route
        .prefix("/e2e")
        .without_middleware::<PreventRequestForgery>()
        .group(|route| {
            route.post("/database", e2e::database::store);
            route.post("/posts", e2e::posts::store);
        });
}
