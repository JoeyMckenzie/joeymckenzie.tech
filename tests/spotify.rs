use laravel::http::client;
use laravel::testing::prelude::*;
use serde_json::{Value, json};

fn app_with_spotify() -> Application {
    app::testing::configure()
        .with_envs([
            ("SPOTIFY_CLIENT_ID", "client-id"),
            ("SPOTIFY_CLIENT_SECRET", "client-secret"),
            ("SPOTIFY_REFRESH_TOKEN", "refresh-token"),
        ])
        .create()
}

fn app_without_spotify() -> Application {
    app::testing::configure()
        .with_envs([
            ("SPOTIFY_CLIENT_ID", ""),
            ("SPOTIFY_CLIENT_SECRET", ""),
            ("SPOTIFY_REFRESH_TOKEN", ""),
        ])
        .create()
}

fn track() -> Value {
    json!({
        "is_playing": true,
        "item": {
            "type": "track",
            "name": "Paranoid Android",
            "artists": [{ "name": "Radiohead" }, { "name": "Guest" }, { "name": "Third" }],
            "album": { "images": [{ "url": "https://i.scdn.co/image/ok" }] },
            "external_urls": { "spotify": "https://open.spotify.com/track/1" }
        }
    })
}

#[laravel::test(app = app_with_spotify)]
async fn it_shows_the_current_track_with_at_most_two_artists(app: Application) {
    let http = client::fake()
        .with("accounts.spotify.com/*", json!({ "access_token": "access-token" }))
        .with("api.spotify.com/*", track())
        .prevent_stray_requests();

    app.get("/now-playing").await.assert_ok().assert_exact_json(json!({
        "nowPlaying": {
            "title": "Paranoid Android",
            "artist": "Radiohead, Guest",
            "albumImage": "https://i.scdn.co/image/ok",
            "href": "https://open.spotify.com/track/1"
        }
    }));

    http.assert_sent(|request| {
        request.url().starts_with("https://accounts.spotify.com/api/token")
            && request.data()["grant_type"] == "refresh_token"
            && request.data()["refresh_token"] == "refresh-token"
    });
    http.assert_sent(|request| {
        request.url().starts_with("https://api.spotify.com/v1/me/player")
            && request.has_header("authorization", "Bearer access-token")
    });
}

#[laravel::test(app = app_with_spotify)]
async fn podcast_episodes_show_the_show_as_the_artist(app: Application) {
    let _http = client::fake()
        .with("accounts.spotify.com/*", json!({ "access_token": "access-token" }))
        .with(
            "api.spotify.com/*",
            json!({
                "is_playing": true,
                "item": {
                    "type": "episode",
                    "name": "Episode 12",
                    "show": { "name": "The Podcast" },
                    "images": [{ "url": "https://i.scdn.co/image/show" }]
                }
            }),
        )
        .prevent_stray_requests();

    app.get("/now-playing")
        .await
        .assert_json_path("nowPlaying.title", "Episode 12")
        .assert_json_path("nowPlaying.artist", "The Podcast")
        .assert_json_path("nowPlaying.albumImage", "https://i.scdn.co/image/show");
}

#[laravel::test(app = app_with_spotify)]
async fn nothing_is_playing_when_spotify_has_no_active_device_or_is_paused(app: Application) {
    let _http = client::fake()
        .with("accounts.spotify.com/*", json!({ "access_token": "access-token" }))
        .with("api.spotify.com/*", client::response().status(204))
        .prevent_stray_requests();
    app.get("/now-playing")
        .await
        .assert_exact_json(json!({ "nowPlaying": null }));
}

#[laravel::test(app = app_with_spotify)]
async fn a_paused_track_is_not_playing(app: Application) {
    let mut paused = track();
    paused["is_playing"] = json!(false);
    let _http = client::fake()
        .with("accounts.spotify.com/*", json!({ "access_token": "access-token" }))
        .with("api.spotify.com/*", paused)
        .prevent_stray_requests();
    app.get("/now-playing")
        .await
        .assert_exact_json(json!({ "nowPlaying": null }));
}

#[laravel::test(app = app_with_spotify)]
async fn a_failing_token_refresh_shows_nothing_playing_instead_of_an_error(app: Application) {
    let http = client::fake()
        .with(
            "accounts.spotify.com/*",
            client::response().status(400).json(json!({ "error": "invalid_grant" })),
        )
        .prevent_stray_requests();

    app.get("/now-playing")
        .await
        .assert_ok()
        .assert_exact_json(json!({ "nowPlaying": null }));
    http.assert_not_sent(|request| request.url().contains("api.spotify.com"));
}

#[laravel::test(app = app_with_spotify)]
async fn responses_are_cached_so_visitors_do_not_each_hit_spotify(app: Application) {
    let http = client::fake()
        .with("accounts.spotify.com/*", json!({ "access_token": "access-token" }))
        .with("api.spotify.com/*", track())
        .prevent_stray_requests();

    app.get("/now-playing")
        .await
        .assert_json_path("nowPlaying.title", "Paranoid Android");
    app.get("/now-playing")
        .await
        .assert_json_path("nowPlaying.title", "Paranoid Android");

    http.assert_sent_count(2);
}

#[laravel::test(app = app_without_spotify)]
async fn without_credentials_nothing_is_playing_and_spotify_is_never_called(app: Application) {
    let http = client::fake().prevent_stray_requests();
    app.get("/now-playing")
        .await
        .assert_ok()
        .assert_exact_json(json!({ "nowPlaying": null }));
    http.assert_nothing_sent();
}

#[laravel::test(app = app_without_spotify)]
async fn authorizing_requires_the_client_credentials(app: Application) {
    app.command("spotify:authorize")
        .await
        .assert_failed()
        .assert_error_output_contains("SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET must be set.");
}
