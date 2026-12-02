use laravel::config::Section;

#[derive(Debug, Clone, Section)]
pub struct Sentry {
    #[env("SENTRY_DSN")]
    pub dsn: Option<String>,
}

/// The Spotify app behind the footer's now-playing widget. `spotify:authorize` mints the refresh token. Without
/// all three, the widget shows nothing playing.
#[derive(Debug, Clone, Section)]
pub struct Spotify {
    #[env("SPOTIFY_CLIENT_ID")]
    pub client_id: Option<String>,
    #[env("SPOTIFY_CLIENT_SECRET")]
    pub client_secret: Option<String>,
    #[env("SPOTIFY_REFRESH_TOKEN")]
    pub refresh_token: Option<String>,
}
