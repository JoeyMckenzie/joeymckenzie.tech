# joeymckenzie.tech

The source for [joeymckenzie.tech](https://joeymckenzie.tech): a [Laravel for Rust](https://laravel.com/rust/docs) app with an Inertia, React, Astryx, and StyleX frontend, deployed to Laravel Cloud.

Posts are Markdown in `content/blog/`. The build renders them to HTML with Shiki (Tokyo Night), and each deploy imports them into Postgres with `posts:import`, uploading their images to R2. See `AGENTS.md` for how it fits together.

```shell
npm ci && npm run build          # renders content/ and builds assets
cargo run -- migrate
cargo run -- posts:import
npm run dev
```

Tests: `cargo test`, `npm test`, and `npm run test:e2e`. Work is tracked with [Backlog.md](https://github.com/MrLesk/Backlog.md) in `.backlog/` (`backlog browser`).
