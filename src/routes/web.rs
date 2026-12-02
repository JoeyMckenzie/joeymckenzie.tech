use laravel::prelude::*;

use crate::http::handlers::{home, posts, tags};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/blog", posts::index);
    route.get("/blog/{slug}", posts::show);
    route.get("/tags/{tag:slug}", tags::show);

    route.fallback(async || laravel::abort(404));
}
