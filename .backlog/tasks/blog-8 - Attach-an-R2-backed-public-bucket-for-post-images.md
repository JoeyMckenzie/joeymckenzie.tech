---
id: BLOG-8
title: Attach an R2-backed public bucket for post images
status: Done
assignee: []
created_date: '2026-12-02T20:26:06Z'
updated_date: '2026-12-03T00:39:04Z'
labels:
  - infra
  - content
milestone: m-4
dependencies: []
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Attach a public Cloud object storage bucket named public so it replaces the local public disk; posts:import then uploads content/images there and rewrites image URLs to the bucket's domain.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Bucket is attached as the public disk
- [x] #2 Images in posts load from the bucket's public URL
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Verified with the Laravel Cloud MCP and on production (laravel-rust-blog-production-8iliwr.laravel.cloud): bucket website_production is attached as the public disk; post images load from the bucket URL (fls-a35e56f0-...laravel.cloud/images/..., 200 image/webp), and the restored BLOG-15 videos link there too. Setup done in the Laravel Cloud post import and health thread.
<!-- SECTION:FINAL_SUMMARY:END -->
