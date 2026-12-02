---
id: BLOG-12
title: Redirect old trailing-slash post URLs
status: Done
assignee: []
created_date: '2026-12-02T20:26:08Z'
updated_date: '2026-12-02T20:51:29Z'
labels:
  - seo
milestone: m-3
dependencies: []
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The Astro and Next.js sites linked posts as /blog/<slug>/; redirect those permanently to /blog/<slug>.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 /blog/<slug>/ answers 301 to /blog/<slug>
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
A global remove_trailing_slash middleware answers GET and HEAD requests for any path ending in / (except the root) with a 301 to the same path without it, keeping the query string. The router had been serving both URLs with 200.
<!-- SECTION:FINAL_SUMMARY:END -->
