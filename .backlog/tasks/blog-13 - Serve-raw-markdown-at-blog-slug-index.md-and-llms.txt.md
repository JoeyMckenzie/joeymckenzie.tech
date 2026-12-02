---
id: BLOG-13
title: Serve raw markdown at /blog/<slug>/index.md and llms.txt
status: Done
assignee: []
created_date: '2026-12-02T20:26:08Z'
updated_date: '2026-12-02T20:51:30Z'
labels:
  - seo
  - content
milestone: m-3
dependencies: []
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The current site serves each post's source and an llms.txt index; posts.markdown already stores the source.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 index.md returns the post source as text/markdown
- [x] #2 llms.txt lists posts
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
/blog/<slug>/index.md serves the post's file verbatim (the content build now stores the whole source, frontmatter included) as text/markdown; drafts 404. /llms.txt lists published posts linking their sources, matching the old site's format.
<!-- SECTION:FINAL_SUMMARY:END -->
