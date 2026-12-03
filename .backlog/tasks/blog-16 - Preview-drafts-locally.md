---
id: BLOG-16
title: Preview drafts locally
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:09Z'
updated_date: '2026-12-03T01:52:17Z'
labels:
  - content
milestone: m-1
dependencies: []
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Drafts (draft: true) import with no published_at and 404. Show them when APP_ENV=local so a post can be read while it's written.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A draft renders locally and stays hidden in production
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
With APP_ENV=local, /blog/<slug> renders drafts and scheduled posts with an amber 'draft' label in place of the date and no older/newer links. Everywhere else, and in every list, feed, sitemap, llms.txt, and index.md, they stay hidden (covered by the existing testing-env 404 test; the framework refuses database-refreshing tests under APP_ENV=local, so the local render was checked by hand).
<!-- SECTION:FINAL_SUMMARY:END -->
