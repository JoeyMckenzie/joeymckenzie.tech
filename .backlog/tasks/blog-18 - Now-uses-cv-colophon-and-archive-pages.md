---
id: BLOG-18
title: Now, uses, cv, colophon, and archive pages
status: Done
assignee: []
created_date: '2026-12-02T20:26:10Z'
updated_date: '2026-12-02T20:42:10Z'
labels:
  - frontend
  - content
milestone: m-2
dependencies: []
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Port the remaining pages from the Next.js site.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 /now, /uses, and /cv render with Astryx
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Ported /now, /uses, /cv, /colophon, and /archive from the Next.js site with Astryx, plus the home intro and footer links. Static pages are route.inertia routes with route-level head metadata; the archive has its own handler. Colophon copy was updated to describe this stack and should get a pass in Joey's voice.
<!-- SECTION:FINAL_SUMMARY:END -->
