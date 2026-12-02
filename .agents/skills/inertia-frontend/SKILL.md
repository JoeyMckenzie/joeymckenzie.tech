---
name: inertia-frontend
description: Builds Inertia v3, React, TypeScript, and StyleX frontend pages and forms in a Laravel for Rust application. Use when creating or editing files under resources/js/, resources/css/, resources/views/, or wiring Inertia responses and shared props.
---

# Inertia Frontend (React + TypeScript + Vite Plus)

Consult `<docs>/inertia.md` (via `.agents/skills/writing-laravel-rust-apps/scripts/docs-path.sh`) for Laravel for Rust's server-side Inertia integration (rendering, deferred/live props, flash data, error pages, SSR, and testing). For client-side Inertia v3 APIs (`@inertiajs/react`, `<Form>`, `useForm`, persistent layouts, manual visits, scroll management), you can also consult the official Inertia docs at https://inertiajs.com/docs/v3—just note that server-side examples there are written in Laravel PHP, so always check the installed `<docs>/inertia.md` for the Rust API.

## Layout

- `resources/js/app.tsx` — Inertia client entry point.
- `resources/js/pages/` — Page components matching `inertia::render("posts/index", ...)` → `resources/js/pages/posts/index.tsx`.
- `resources/js/pages/error.tsx` — Custom Inertia error page.
- `resources/views/app.html` — Root HTML template.
- `resources/css/app.css` — CSS entry: the reset and base styles (in a `reset` layer), plus the `@stylex;` directive where StyleX appends our compiled styles.
- `resources/css/prose.css` — Styles for article HTML from the content build (`[data-prose]`, in a `prose` layer), driven by `--prose-*` variables that `components/prose.tsx` sets from the tokens. StyleX has no descendant selectors, so it cannot style HTML it did not render.
- `resources/js/tokens.stylex.ts` — The theme: colors, radii, type sizes, tracking, fonts, and breakpoints. Every color and size comes from here.
- `resources/js/site.ts` — Site constants and the nav.
- `src/http/middleware/handle_inertia_requests.rs` — Shared props, root view, error page, and asset versioning.

Put reusable components in `resources/js/components/`, layouts in `resources/js/layouts/`, and shared types in `resources/js/types/`. Keep types used by only one page in the page file.

Name every file and directory under `resources/js` in kebab-case, such as `layouts/app-layout.tsx` or `pages/auth/forgot-password.tsx`; components inside keep PascalCase names. Inertia page names follow the file path, so render them as `inertia::render("auth/forgot-password", ...)`.

Define components as `const` arrow functions, such as `const AppLayout = ({ title, children }: Props) => { ... };`, and list a file's exports together at its end with `export { AppLayout };`. Use named exports and named imports everywhere; only Inertia pages keep a default export (`export default Login;`), because the page resolver needs one.

## Backend-to-Frontend Conventions

- Render pages from `web` routes using `inertia::render("resource/page", props! { ... })`. Inertia routes must run `HandleInertiaRequests` (registered on the `web` middleware group in `src/app.rs`).
- Pass only the props the page needs—avoid dumping sensitive columns (like password hashes or tokens) into serialized props.
- Use `HandleInertiaRequests::share` for shared props, such as an authenticated user summary or the app name.
- For a one-time message after a form submission, call `inertia::flash` before returning the redirect. Read the message from `usePage().flash` and check its type before rendering it, for example with `typeof toast === 'string'`.
- Return `redirect!(...)` or `Redirect::to(...)` after `POST`/`PUT`/`PATCH`/`DELETE` handlers so Inertia follows the redirect cleanly. Validation errors automatically redirect back with errors attached to the form.

## React, Inertia v3 & StyleX Conventions

- Build UI from plain elements styled with StyleX, and reuse the components in `resources/js/components/` (`Main`, `PageHeader`, `SectionLabel`, `PostCard`, `Badge`, `FormattedDate`, `reveal()`). They were ported from the old Next.js site, so check how it did something before inventing a new look.
- Type every page component's props explicitly to match the Rust `props! { ... }` payload.
- Navigate with Inertia's `Link` for app pages and a plain `<a>` for files the server renders (`/rss.xml`, `/blog/<slug>/index.md`). Drive forms with Inertia's `useForm` or `<Form>`.
- Style elements with `stylex.create()` and `stylex.props()`, using values from `@/tokens.stylex` instead of raw colors. Components that accept styles take a `style?: StyleXStyles` prop. No `className` (except on HTML the content build emits), inline `style`, or Tailwind.
- Change colors, fonts, or sizes in `tokens.stylex.ts`, not per page.
- If SSR is enabled, keep initial server and client renders identical—pass timestamps, locale, or random values from Rust props, or initialize browser-only state inside `useEffect`.
- If frontend changes aren't appearing or you hit a Vite manifest error, run `npm run build` (or ensure `npm run dev` is running).

## Verification Commands

```sh
npm run types:check   # TypeScript typecheck (tsc --noEmit)
npm run check         # Vite Plus lint/format check
npm test              # Vitest unit tests (vp test); npm run test:watch to watch
npm run build         # Production frontend build
npm run build:ssr     # Production client + SSR build
```

`npm run check` runs Oxfmt and Oxlint through Vite Plus, configured in the `fmt` and `lint` blocks of `vite.config.ts`; don't add separate `.oxlintrc`/`.oxfmtrc` files or ESLint/Prettier. Lint includes Oxlint's React rules (rules of hooks, exhaustive deps, `jsx-key`), and warnings fail the check, so fix hook dependencies instead of silencing them. `npm run check:fix` applies formatting and safe fixes.

## Unit Tests

Vite Plus bundles Vitest, so don't install `vitest` or add a `vitest.config.ts`: tests run through `vp test`, configured in the `test` block of `vite.config.ts`, and import from `vite-plus/test`. Put a test beside its code as `*.test.ts(x)` under `resources/js/` or `scripts/`. Tests run in jsdom with React Testing Library (`@testing-library/react`); `resources/js/test-setup.ts` unmounts between tests.

Unit-test logic a browser run would miss: pure helpers, build scripts such as `scripts/build-content.ts`, and components that branch on their props or page data, such as `PostCard`. Query by role or text and assert what renders. Mock `usePage` with `vi.mock('@inertiajs/react')` rather than mounting an Inertia app. Leave full flows (navigation, rendered posts, not-found pages) to the Playwright tests in `e2e/`, and don't test StyleX or Inertia themselves.
