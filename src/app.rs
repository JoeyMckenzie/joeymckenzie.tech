use laravel::foundation::ApplicationBuilder;
use laravel::head::{Feed, Head, OgType, Robots, TwitterCard};
use laravel::{Application, inertia, model};

use crate::config::proxies::TrustedProxies;
use crate::http::middleware::{HandleInertiaRequests, remove_trailing_slash};
use crate::models::User;
use crate::routes;

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_head(|head, config| {
            head.defaults(
                Head::new()
                    .description("Writing about software, mostly.")
                    .canonical()
                    .og_type(OgType::Website)
                    .og_site_name(&config.app.name)
                    .twitter_card(TwitterCard::SummaryLargeImage)
                    .twitter_site("@_joeyMcKenzie")
                    .feed(Feed::rss("/rss.xml").title(&config.app.name)),
            );
            head.errors(Head::new().robots([Robots::NoIndex, Robots::Follow]));
        })
        .with_routing(|routing, config| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");

            if config.app.env.as_str() == "e2e" {
                routing.web(routes::e2e::routes);
            }
        })
        .with_middleware(|middleware, config| {
            let proxies = &config.section::<TrustedProxies>().addresses;
            if !proxies.is_empty() {
                middleware.trust_proxies(proxies);
            }
            middleware.append(remove_trailing_slash);

            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests));
            });
        })
}

#[must_use]
pub fn create() -> Application {
    configure().create()
}
