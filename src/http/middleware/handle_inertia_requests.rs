use laravel::inertia::{self, Props, props};
use laravel::prelude::*;

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    fn share(&self, _request: &Request) -> impl Future<Output = laravel::Result<Props>> + Send {
        std::future::ready(Ok(props! {
            name => laravel::config().app.name.clone(),
        }))
    }

    fn error_page(&self) -> Option<&str> {
        Some("error")
    }
}
