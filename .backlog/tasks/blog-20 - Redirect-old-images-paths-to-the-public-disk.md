---
id: BLOG-20
title: Redirect old /images paths to the public disk
status: Done
assignee: []
created_date: '2026-12-02T21:05:06Z'
labels:
  - seo
  - content
milestone: m-3
dependencies: []
ordinal: 20000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Posts' raw markdown and old external links use /images/...; posts:import moves images to the public disk (local storage, R2 on Cloud).
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
/images/{*path} answers 302 to the public disk's URL for images/<path>. Temporary, because browsers cache a 301 indefinitely and the bucket domain could change. Paths with empty or .. segments 404.
<!-- SECTION:FINAL_SUMMARY:END -->
