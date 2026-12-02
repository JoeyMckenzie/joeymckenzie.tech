---
id: BLOG-4
title: Playwright end-to-end tests with e2e-only fixtures
status: Done
assignee: []
created_date: '2026-12-02T20:26:05Z'
labels:
  - testing
milestone: m-0
dependencies: []
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
e2e/ runs against the app with APP_ENV=e2e on its own laravel_e2e database; /e2e/database and /e2e/posts exist only in that environment.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
npm run test:e2e covers the home page, a post with highlighted code, tags, and draft 404s.
<!-- SECTION:FINAL_SUMMARY:END -->
