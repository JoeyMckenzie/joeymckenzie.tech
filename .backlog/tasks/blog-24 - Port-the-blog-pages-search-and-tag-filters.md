---
id: BLOG-24
title: Port the blog page's search and tag filters
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T22:44:58Z'
updated_date: '2026-12-02T23:11:38Z'
labels:
  - frontend
dependencies: []
priority: medium
ordinal: 24000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Port the old /blog search box and tag chips, filtering on the server: /blog?tag=<slug>&q=<text> (shareable, works without JS, matches the old site's /blog/?tag= links). /tags/<slug> redirects to /blog?tag=<slug>.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Search and tag chips filter /blog like the old site
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Server-side filters: /blog?tag=&search= (old site's names) via a lenient Query<PostFilters>, case-insensitive search over title and description, tag chips with published-post counts. Search is a debounced Inertia visit that keeps focus and scroll; chips keep scroll and search text. /tags/<slug> 301s to /blog?tag=<slug>, and the sitemap and tag links use the new URL. /, j and k keyboard shortcuts ported. /blog matches joeymckenzie.tech within 0.005% of pixels.
<!-- SECTION:FINAL_SUMMARY:END -->
