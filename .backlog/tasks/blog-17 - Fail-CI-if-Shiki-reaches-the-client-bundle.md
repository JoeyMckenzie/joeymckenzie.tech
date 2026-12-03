---
id: BLOG-17
title: Fail CI if Shiki reaches the client bundle
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:10Z'
updated_date: '2026-12-03T00:36:24Z'
labels:
  - frontend
  - performance
milestone: m-1
dependencies: []
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Shiki in the browser has been slow before. Highlighting happens at build time today; add a CI check on public/build so it stays that way.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 CI fails when public/build contains Shiki
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a 'Keep Shiki out of the browser bundle' step to CI's Frontend job, after the build: it greps public/build JS and WASM for shiki/oniguruma/tokyo-night and fails with the offending files. Proved it: passes on main; with a temporary shiki import in now.tsx it fails naming tokyo-night-*.js and now-*.js. CSS is skipped so .shiki class names in styles can't trip it.
<!-- SECTION:FINAL_SUMMARY:END -->
