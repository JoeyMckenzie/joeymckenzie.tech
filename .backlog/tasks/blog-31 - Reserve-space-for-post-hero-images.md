---
id: BLOG-31
title: Reserve space for post hero images
status: To Do
assignee:
  - '@amp'
created_date: '2026-12-03T01:06:54Z'
labels:
  - frontend
  - backend
dependencies: []
priority: medium
ordinal: 31000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
With Inertia SSR on (BLOG-14), post text paints before the hero image loads, and the unsized hero then pushes the article down: Lighthouse CLS 0.13-0.22 on posts with a hero (was 0 client-rendered). Record each hero's width and height at content build (they live in content/images), store them with the post, and render them on the <img> so the browser reserves the space without cropping.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Posts with a hero image have CLS near 0 under Lighthouse mobile
- [ ] #2 Hero images keep their natural aspect ratio
<!-- AC:END -->
