//! The Spotify Web API calls behind the now-playing widget and `spotify:authorize`.

use laravel::cache;
use laravel::http::client;
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::config::services::Spotify;

pub const AUTHORIZE_URL: &str = "https://accounts.spotify.com/authorize";
const TOKEN_URL: &str = "https://accounts.spotify.com/api/token";
const PLAYER_URL: &str = "https://api.spotify.com/v1/me/player";
pub const SCOPES: &str = "user-read-currently-playing user-read-playback-state";

/// What the footer shows: a track (or podcast episode) and who made it.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct NowPlaying {
    pub title: String,
    pub artist: String,
    pub album_image: Option<String>,
    pub href: Option<String>,
}

#[derive(Deserialize)]
struct Player {
    #[serde(default)]
    is_playing: bool,
    item: Option<Item>,
}

#[derive(Deserialize)]
struct Item {
    #[serde(rename = "type", default)]
    kind: String,
    #[serde(default)]
    name: String,
    #[serde(default)]
    artists: Vec<Named>,
    show: Option<Named>,
    album: Option<Album>,
    #[serde(default)]
    images: Vec<Image>,
    external_urls: Option<ExternalUrls>,
}

#[derive(Deserialize)]
struct Named {
    name: String,
}

#[derive(Deserialize)]
struct Album {
    #[serde(default)]
    images: Vec<Image>,
}

#[derive(Deserialize)]
struct Image {
    url: String,
}

#[derive(Deserialize)]
struct ExternalUrls {
    spotify: Option<String>,
}

#[derive(Deserialize)]
struct Tokens {
    access_token: Option<String>,
    refresh_token: Option<String>,
}

impl From<Item> for NowPlaying {
    fn from(item: Item) -> Self {
        let (artist, images) = if item.kind == "episode" {
            (item.show.map_or_else(String::new, |show| show.name), item.images)
        } else {
            let artists: Vec<_> = item.artists.into_iter().take(2).map(|artist| artist.name).collect();
            (
                artists.join(", "),
                item.album.map_or_else(Vec::new, |album| album.images),
            )
        };

        NowPlaying {
            title: item.name,
            artist,
            album_image: images.into_iter().next().map(|image| image.url),
            href: item.external_urls.and_then(|urls| urls.spotify),
        }
    }
}

/// What's playing right now, or `None` when nothing is, Spotify isn't configured, or the API fails. Failures are
/// logged rather than raised: the widget is decoration and must never break a page.
pub async fn now_playing() -> Option<NowPlaying> {
    let config = laravel::config();
    let spotify = config.section::<Spotify>();
    let (Some(id), Some(secret), Some(refresh_token)) = (
        set(spotify.client_id.as_deref()),
        set(spotify.client_secret.as_deref()),
        set(spotify.refresh_token.as_deref()),
    ) else {
        return None;
    };

    match player(id, secret, refresh_token).await {
        Ok(playing) => playing,
        Err(error) => {
            tracing::warn!(%error, "Spotify now-playing request failed");
            None
        }
    }
}

/// A config value that is present and non-empty, since `.env.example` ships the keys blank.
#[must_use]
pub fn set(value: Option<&str>) -> Option<&str> {
    value.filter(|value| !value.is_empty())
}

async fn player(id: &str, secret: &str, refresh_token: &str) -> laravel::Result<Option<NowPlaying>> {
    // Access tokens last an hour; refresh a little before that.
    let token: String = cache::remember("spotify:access_token", 50.minutes(), async || {
        let tokens: Tokens = client::post(TOKEN_URL)
            .basic_auth(id, secret)
            .form([("grant_type", "refresh_token"), ("refresh_token", refresh_token)])
            .timeout(5.seconds())
            .ensure_successful()
            .await?
            .json()?;
        tokens
            .access_token
            .ok_or_else(|| laravel::Error::msg("Spotify's token response had no access_token"))
    })
    .await?;

    let response = client::get(PLAYER_URL)
        .token(&token)
        .query([("additional_types", "track,episode")])
        .timeout(5.seconds())
        .await?;

    // 204: no active device, so nothing is playing.
    if response.status() == 204 {
        return Ok(None);
    }
    let player: Player = response.ensure_successful()?.json()?;

    Ok(player.is_playing.then_some(player.item).flatten().map(NowPlaying::from))
}

/// Trades the code from the authorize redirect for a refresh token.
pub async fn exchange_code(id: &str, secret: &str, code: &str, redirect_uri: &str) -> laravel::Result<String> {
    let tokens: Tokens = client::post(TOKEN_URL)
        .basic_auth(id, secret)
        .form([
            ("grant_type", "authorization_code"),
            ("code", code),
            ("redirect_uri", redirect_uri),
        ])
        .timeout(5.seconds())
        .ensure_successful()
        .await?
        .json()?;

    tokens
        .refresh_token
        .ok_or_else(|| laravel::Error::msg("Spotify's token response had no refresh_token"))
}
