---
id: BLOG-34
title: Load StyleX styles under the Vite dev server
status: Done
assignee:
  - '@amp'
created_date: '2026-12-03T06:05:42Z'
updated_date: '2026-12-03T06:08:58Z'
labels:
  - frontend
  - bug
dependencies: []
priority: medium
ordinal: 34000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Under `laravel dev` / `npm run dev`, Vite writes public/hot and the app loads modules from the dev server, but pages render unstyled. In dev, @stylexjs/unplugin serves every StyleX rule at <vite origin>/virtual:stylex.css and links it only through Vite's transformIndexHtml hook, which never runs because the app renders its HTML from resources/views/app.html. StyleX's own dev runtime can't help: it fetches /virtual:stylex.css relative to the page, which is the Rust app. Production builds are unaffected (StyleX writes a real stylesheet).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 With the Vite dev server running, pages render fully styled
- [x] #2 Editing a StyleX style updates the page without a full reload
- [x] #3 The production bundle contains none of the dev-only code
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. In resources/js/app.tsx, under import.meta.hot, link <vite origin>/virtual:stylex.css (origin from import.meta.url; new URL(path, import.meta.url) is rewritten by Vite as an asset) and cache-bust it on stylex:css-update.
2. Verify with vp dev + cargo run: styled first load, style edit applies without a full reload, production bundle has no virtual:stylex reference.
3. Run npm run check, types:check, npm test.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Under the Vite dev server, pages rendered unstyled: @stylexjs/unplugin serves every StyleX rule at <vite origin>/virtual:stylex.css but links it only through Vite's transformIndexHtml hook, which never runs for resources/views/app.html. resources/js/app.tsx now links that stylesheet under import.meta.hot (URL built from import.meta.url's origin, since Vite rewrites new URL(path, import.meta.url) into /@fs/...) and swaps in a cache-busted copy on stylex:css-update once it loads. Verified with vp dev + cargo run in Chromium: unstyled before, styled after; editing home.tsx's intro marginTop 28 -> 77 -> 28 updated the open page each time with no reload and one stylesheet link. npm run build output has no virtual:stylex / stylex:css-update reference; check, types:check, and npm test (18) pass.
<!-- SECTION:FINAL_SUMMARY:END -->
