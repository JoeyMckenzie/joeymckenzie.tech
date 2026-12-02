---
id: BLOG-25
title: Spotify now-playing widget
status: To Do
assignee:
  - '@amp'
created_date: '2026-12-02T22:52:29Z'
labels:
  - backend
  - frontend
dependencies: []
priority: medium
ordinal: 25000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Bring back the Spotify now-playing flair from the archive/laravel-again-v2 branch of JoeyMckenzie/joeymckenzie.tech, done the Laravel for Rust way.

- spotify:authorize console command: prints the authorize URL (scopes user-read-currently-playing, user-read-playback-state; state check), catches the callback on a loopback port (default http://127.0.0.1:8888/callback), exchanges the code, and prints a refresh token for SPOTIFY_REFRESH_TOKEN.
- SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET / SPOTIFY_REFRESH_TOKEN in a config struct, set on Laravel Cloud as secrets.
- A Spotify client (laravel::http client) that refreshes the access token and reads currently-playing, mapping a track or episode to title, artist, and link; any error or 204 means nothing playing.
- GET JSON endpoint cached ~30s (laravel cache), returning { nowPlaying: ... | null }.
- Footer widget in StyleX matching the site: mono label, amber ▶ track — artist linking to Spotify, or ♪ not listening; polls the endpoint.
- Tests: Rust feature tests with the HTTP client faked (playing, nothing playing, Spotify error), and a Vitest test for the widget's two states.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 spotify:authorize mints a refresh token through the OAuth code flow
- [ ] #2 The now-playing endpoint is cached ~30s and returns null on nothing playing or errors
- [ ] #3 The footer shows the current track or 'not listening', styled like the rest of the site
- [ ] #4 Spotify calls are faked in tests; no test hits the real API
<!-- AC:END -->
