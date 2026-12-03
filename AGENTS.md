# joeymckenzie.tech

Joey McKenzie's personal site and blog: a Laravel for Rust application with an Inertia + React + TypeScript frontend styled with plain StyleX. It deploys to Laravel Cloud with Postgres 19 and an R2 bucket for post images.

## How posts work

Posts are Markdown files in `content/blog/<slug>.md` with frontmatter (`title`, `description`, `pubDate`, optional `heroImage`, `tags`, `draft: true`). Images and videos live in `content/images/` and posts reference them as `/images/...`; the content build records each hero's size and writes smaller `<name>.<width>w.webp` copies beside it (git-ignored build output that `posts:import` uploads), which `resources/js/components/hero.ts` turns into the post hero's `srcset` and the cards' thumbnails; the content build fails when a post links an `/images/...` file that isn't there, or media under any other root path, which nothing serves.

1. `npm run content:build` (runs before every `npm run build`) renders each post with unified and highlights code with Shiki's Tokyo Night theme into `bootstrap/content/posts.json`. `scripts/build-content.ts` owns this step.
2. `posts:import` (`src/content.rs`), run on every deploy, upserts posts and tags from that manifest, deletes posts no longer in `content/`, uploads `content/images/` to the `public` disk, and rewrites image URLs to where the disk serves them.
3. Pages serve the stored HTML (`posts/show` gets it as the `body` prop). Shiki never runs in the browser; keep it that way, since client-side highlighting has made pages slow before. CI's Frontend job fails if Shiki shows up in `public/build`.

A post with no `published_at` (a draft) or a future one is hidden and 404s, except that with `APP_ENV=local` its page renders (marked `draft`) so you can preview it; lists, feeds, and the sitemap never include it. Each published post's markdown file is served verbatim at `/blog/<slug>/index.md` (from `posts.markdown`) and indexed by `/llms.txt`; `/rss.xml` and `/sitemap.xml` render from `resources/views/feeds/`. The global `remove_trailing_slash` middleware 301s the old sites' `/path/` links to `/path`, so don't add routes that end in a slash. `/blog` filters on the server from `?tag=` and `?search=` (the old site's parameter names), and `/tags/<slug>` 301s to `/blog?tag=<slug>`. `/images/...` paths in markdown 302 to the public disk (`src/http/handlers/images.rs`). Article SEO is server-rendered with `laravel::head`: global defaults in `src/app.rs`, per-post title, description, Open Graph, and `BlogPosting` JSON-LD in `impl From<&Post> for Head` in `src/models/post.rs`. Article bodies are styled by `resources/css/prose.css` because StyleX can't select inside HTML it didn't render. The content build also wraps each code block with its language label and copy button and appends `#` heading anchors; `components/prose.tsx` handles the copy click.

## Project Layout

- `src/app.rs` — Application configuration: migrations, head defaults, routing, trusted proxies, and middleware.
- `src/content.rs` — The post importer behind `posts:import`.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`, and `e2e.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/models/` — Models with their factories (`Post`, `Tag`, `User`).
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `database/migrations/` — Migrations.
- `content/` — Posts and their images.
- `scripts/` — Node build scripts (`build-content.ts`) and the Backlog portal proxy.
- `resources/js/pages/` — Inertia React pages; `layouts/`, `components/`, and `types/` beside them.
- `tests/` — Rust feature and command tests (`#[laravel::test]`).
- `e2e/` — Playwright browser tests. Their fixtures live in `src/routes/e2e.rs` and register only when `APP_ENV=e2e`.

## Commands

- Run Rust tests: `cargo test` (filter by name, e.g. `cargo test posts`)
- Run frontend unit tests: `npm test` (Vitest through vite-plus, in `resources/js/**/*.test.tsx` and `scripts/**/*.test.ts`)
- Run end-to-end tests: `npm run test:e2e` (Playwright in `e2e/`; starts the app with `APP_ENV=e2e` on port 8100 against its own `laravel_e2e` database)
- Render posts: `npm run content:build`, then load them with `cargo run -- posts:import`. The `app` service does both on start (`amp orb service restart app` after editing content).
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets -- -D warnings` (clippy::pedantic is on in `Cargo.toml`; fix findings instead of adding `allow`s)
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)
- Run Git hooks: `prek run --all-files` (`prek.toml`). `prek install` sets up pre-commit (hygiene, `cargo fmt`, clippy, `vp check`, `tsc`, the content build, zizmor on workflows), commit-msg (commitizen), and pre-push (`npm audit`, `cargo audit`); `.agents/setup` installs them in orbs. Locally, install `prek` and `cargo-audit` first. Fix what a hook reports and commit again; don't bypass hooks with `--no-verify`.

## Deploying

Laravel Cloud builds with `cargo build --release` and `npm ci && npm run build:ssr`, runs the Inertia SSR server through the app instance's Inertia SSR setting with `INERTIA_SSR=true`, and deploys with `<binary> migrate --force && <binary> posts:import`. Attach the R2-backed object storage bucket as a public disk named `public`, and set `TRUSTED_PROXIES=*`. Local Postgres, CI, and Cloud all run Postgres 19.

The footer's Spotify now-playing widget polls `GET /now-playing` (`src/spotify.rs`, cached 30 seconds) and needs `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN` locally and as Laravel Cloud secrets; without them it shows "not listening". Mint the refresh token with `cargo run -- spotify:authorize`, after registering the `http://127.0.0.1:8888/callback` redirect URI on the Spotify app. Tests fake Spotify with `client::fake()`; never call it for real.

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Style with plain StyleX; there is no component library. The look is ported from the old Next.js site (`JoeyMckenzie/joeymckenzie.tech`), so match it rather than inventing new styles. Every color, radius, type size, tracking value, font, and breakpoint lives in `resources/js/tokens.stylex.ts`; change the theme there, never per page. Reuse the components in `resources/js/components/` (`Main`, `PageHeader`, `Section`/`SectionLabel`, `PostCard`, `Badge`, `NameList`, `reveal()`). `resources/css/app.css` holds only the reset and base styles, in a `reset` layer under StyleX. Fonts are Google's Geist and Geist Mono from `@fontsource-variable`. Mono labels (nav, footer, section labels, tags, dates and reading time, code-block labels) are lowercase, never uppercase. Use `react-icons` for icons. Entrance animations are the CSS `reveal()`; Motion (`motion/react`) animates only `/blog`'s filtered list, so import it in pages that need it, not in shared components, to keep it out of other pages' bundles, and respect `useReducedMotion()`. Route changes are browser view transitions: `app.tsx` turns on Inertia's `viewTransition` for every visit that doesn't preserve state (unless reduced motion is on), and `resources/css/app.css` styles the named `page`, `site-header`, `nav-active`, and `hero-<slug>` (class `morph`) snapshots; keep those names unique on a page, or the browser skips the transition.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- Return `laravel::Result` from fallible code and let `?` convert foreign errors; add `.context()` where a low-level error wouldn't say what the app was doing. Don't add `anyhow`.
- Log with `tracing` macros and structured fields, not interpolated strings.
- Write Conventional Commit messages (`feat: ...`, `fix(blog): ...`, `chore: ...`; types `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`). The commit-msg hook and CI's Conventional commits job reject anything else.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, etc.) with subsystem fakes (`storage::fake`, etc.), and test commands with `app.command_args`. Don't test framework behavior itself.

## Tasks

Track work in Backlog.md: tasks live in `.backlog/` with `BLOG-` IDs, grouped into milestones, with bugs labeled `bug`. Before starting, read `backlog://workflow/overview` from the `backlog` MCP server in `.mcp.json` (or run `backlog instructions overview`), find or create the task (assign tasks you create to `@amp` with `medium` priority unless Joey says otherwise; Joey rarely picks one up), move it to In Progress when you start so it shows on the board, and keep its status, plan, and acceptance criteria current. Edit tasks through the MCP server or the `backlog` CLI, not by hand. The `backlog` service serves the board in a portal.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript + StyleX pages, forms, shared props, and Vite Plus assets.
