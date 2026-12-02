---
id: BLOG-22
title: Align nav width with content and space out post previews
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T21:35:59Z'
updated_date: '2026-12-02T21:42:20Z'
labels:
  - frontend
  - design
dependencies: []
priority: medium
ordinal: 22000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Joey's portal review: the nav should be as wide as the page content, like the old site, and the post previews need much more vertical breathing room.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Nav content aligns with the page content width
- [x] #2 Post previews have the old site's vertical spacing
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
TopNav is capped to the content width (first link and last icon line up with the content edges) and the header border moved to app-shell-header so it still spans the page. Post previews use the spacious list density plus 20px above and below each row (~137px rows, up from ~97), titles and dates start-aligned, and Recent writing sits further below the intro.
<!-- SECTION:FINAL_SUMMARY:END -->
