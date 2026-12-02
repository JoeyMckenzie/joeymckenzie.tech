use laravel::head::Head;
use laravel::prelude::*;

use crate::http::handlers::{archive, feed, home, images, llms, now_playing, posts, sitemap};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/blog", posts::index);
    route.get("/blog/{slug}", posts::show);
    route.get("/blog/{slug}/index.md", posts::source::show);
    // Tags used to have their own pages; the blog filters by tag now.
    route.permanent_redirect("/tags/{tag}", "/blog?tag={tag}");
    route.get("/archive", archive::index).with_head(
        Head::new()
            .title("Archive")
            .description("Every post, newest first, one line each."),
    );

    route
        .inertia("/now", "now")
        .with_head(Head::new().title("Now").description(
            "A living changelog of what I'm learning, tinkering with, and thinking about outside of client work.",
        ));
    route.inertia("/uses", "uses").with_head(
        Head::new()
            .title("Uses")
            .description("The tools, software, and hardware I use for development."),
    );
    route.inertia("/cv", "cv").with_head(
        Head::new()
            .title("CV")
            .description("Joey McKenzie's resume and professional experience."),
    );
    route.inertia("/colophon", "colophon").with_head(
        Head::new()
            .title("Colophon")
            .description("What this site is built out of, and why each piece is here."),
    );

    route.get("/now-playing", now_playing::show);
    route.get("/rss.xml", feed::show);
    route.get("/sitemap.xml", sitemap::show);
    route.get("/llms.txt", llms::show);
    route.get("/images/{*path}", images::show);
    route.get("/robots.txt", async || {
        format!(
            "User-agent: *\nAllow: /\n\nSitemap: {}\n",
            laravel::url::to("/sitemap.xml")
        )
    });

    route.fallback(async || laravel::abort(404));
}
