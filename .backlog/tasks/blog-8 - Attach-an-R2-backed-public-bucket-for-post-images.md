---
id: BLOG-8
title: Attach an R2-backed public bucket for post images
status: To Do
assignee: []
created_date: '2026-12-02T20:26:06Z'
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
- [ ] #1 Bucket is attached as the public disk
- [ ] #2 Images in posts load from the bucket's public URL
<!-- AC:END -->
