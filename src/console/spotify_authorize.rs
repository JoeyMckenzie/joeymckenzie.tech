use laravel::console::{Console, command};
use laravel::str;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

use crate::config::services::Spotify;
use crate::spotify;

/// Mint a Spotify refresh token for the now-playing widget through the OAuth authorization-code flow. Register
/// the printed redirect URI in the Spotify app dashboard first, then put the token in `SPOTIFY_REFRESH_TOKEN`.
#[command("spotify:authorize")]
async fn spotify_authorize(
    /// The loopback port Spotify redirects back to.
    #[arg(long, default_value_t = 8888)]
    port: u16,
    console: &mut Console,
) -> laravel::Result<u8> {
    let config = laravel::config();
    let spotify_config = config.section::<Spotify>();
    let (Some(id), Some(secret)) = (
        spotify::set(spotify_config.client_id.as_deref()),
        spotify::set(spotify_config.client_secret.as_deref()),
    ) else {
        console.error("SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET must be set.");
        return Ok(1);
    };

    let redirect_uri = format!("http://127.0.0.1:{port}/callback");
    let state: String = str::random(32);
    let url = format!(
        "{}?client_id={}&response_type=code&redirect_uri={}&scope={}&state={state}&show_dialog=true",
        spotify::AUTHORIZE_URL,
        encode(id),
        encode(&redirect_uri),
        encode(spotify::SCOPES),
    );

    let listener = TcpListener::bind(("127.0.0.1", port)).await?;
    console.line(format!(
        "Register this redirect URI in your Spotify app dashboard:\n  {redirect_uri}\n"
    ));
    console.line(format!("Then open this URL to authorize:\n  {url}\n"));
    console.info("Waiting for the Spotify callback...");

    let (mut socket, _) = tokio::time::timeout(std::time::Duration::from_secs(300), listener.accept())
        .await
        .map_err(|_| laravel::Error::msg("Timed out waiting for the Spotify callback."))??;
    let mut buffer = vec![0; 8192];
    let read = socket.read(&mut buffer).await?;
    let request = String::from_utf8_lossy(&buffer[..read]).into_owned();
    let body = "Authorization received. You can close this tab and return to the terminal.";
    socket
        .write_all(
            format!(
                "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
                body.len()
            )
            .as_bytes(),
        )
        .await?;

    let params = callback_params(&request);
    let param = |name: &str| {
        params
            .iter()
            .find(|(key, _)| key == name)
            .map(|(_, value)| value.as_str())
    };
    if let Some(error) = param("error") {
        console.error(format!("Authorization denied: {error}"));
        return Ok(1);
    }
    if param("state") != Some(state.as_str()) {
        console.error("State mismatch; aborting.");
        return Ok(1);
    }
    let Some(code) = param("code").filter(|code| !code.is_empty()) else {
        console.error("No authorization code in the callback.");
        return Ok(1);
    };

    let refresh_token = spotify::exchange_code(id, secret, code, &redirect_uri).await?;
    console.success("New refresh token:");
    console.line(refresh_token);
    console.line("Set SPOTIFY_REFRESH_TOKEN to this value in .env and on Laravel Cloud, then redeploy.");

    Ok(0)
}

/// Percent-encodes everything but RFC 3986's unreserved characters.
fn encode(value: &str) -> String {
    value
        .bytes()
        .map(|byte| match byte {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'.' | b'_' | b'~' => (byte as char).to_string(),
            _ => format!("%{byte:02X}"),
        })
        .collect()
}

/// The query parameters of the callback's request line, such as `GET /callback?code=..&state=.. HTTP/1.1`.
fn callback_params(request: &str) -> Vec<(String, String)> {
    let target = request
        .lines()
        .next()
        .and_then(|line| line.split(' ').nth(1))
        .unwrap_or_default();
    let query = target.split_once('?').map_or("", |(_, query)| query);
    query
        .split('&')
        .filter_map(|pair| pair.split_once('='))
        .map(|(key, value)| (decode(key), decode(value)))
        .collect()
}

fn decode(value: &str) -> String {
    let bytes = value.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        let hex = bytes.get(i + 1..i + 3).and_then(|pair| std::str::from_utf8(pair).ok());
        match (bytes[i], hex.and_then(|pair| u8::from_str_radix(pair, 16).ok())) {
            (b'%', Some(byte)) => {
                out.push(byte);
                i += 3;
                continue;
            }
            (b'+', _) => out.push(b' '),
            (byte, _) => out.push(byte),
        }
        i += 1;
    }
    String::from_utf8_lossy(&out).into_owned()
}
