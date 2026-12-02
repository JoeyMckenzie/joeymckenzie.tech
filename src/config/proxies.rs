use laravel::config::Section;

#[derive(Debug, Clone, Section)]
pub struct TrustedProxies {
    /// Proxy addresses or networks whose `X-Forwarded-*` headers the app believes, or `*` for any.
    #[env("TRUSTED_PROXIES", separator = ",")]
    pub addresses: Vec<String>,
}
