---
id: BLOG-6
title: Posts and tags imported from markdown with Shiki highlighting
status: Done
assignee: []
created_date: '2026-12-02T20:26:06Z'
labels:
  - backend
  - content
milestone: m-1
dependencies: []
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
npm run content:build renders content/blog/*.md (Tokyo Night via Shiki) to bootstrap/content/posts.json; posts:import upserts posts and tags, removes deleted posts, and uploads content/images to the public disk.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Shiki never ships to the browser: pages serve the stored HTML. All 33 posts from the Next.js site are migrated.
<!-- SECTION:FINAL_SUMMARY:END -->
