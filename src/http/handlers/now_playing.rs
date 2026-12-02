use laravel::cache;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::spotify;

/// The footer widget's poll target. Cached for 30 seconds so every visitor's poll costs Spotify one call at most.
pub async fn show() -> laravel::Result<Json<Value>> {
    let now_playing = cache::remember("spotify:now_playing", 30.seconds(), async || {
        Ok(spotify::now_playing().await)
    })
    .await?;

    Ok(Json(json!({ "nowPlaying": now_playing })))
}
