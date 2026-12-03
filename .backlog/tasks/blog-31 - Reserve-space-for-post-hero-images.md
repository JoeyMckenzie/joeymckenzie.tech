---
id: BLOG-31
title: Reserve space for post hero images
status: Done
assignee:
  - '@amp'
created_date: '2026-12-03T01:06:54Z'
updated_date: '2026-12-03T01:17:07Z'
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
- [x] #1 Posts with a hero image have CLS near 0 under Lighthouse mobile
- [x] #2 Hero images keep their natural aspect ratio
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Two causes, both fixed. (1) The hero had no reserved size: the content build now reads each content/images hero's pixel size (image-size), a migration adds posts.hero_width/hero_height, posts:import stores them, and the post page renders them on the <img> with height:auto, so the browser reserves the natural aspect ratio (rendered 1.459 vs natural 1.461, uncropped). (2) Server-painted text reflowed when Geist loaded: app.css now defines Arial/Liberation Sans fallbacks sized to Geist and Geist Mono with next/font's formula, as the old site had via next/font. Lighthouse mobile on the SSR build, same post: CLS 0.129 -> 0.094 (hero only) -> 0.006 (both); home 0.001.
<!-- SECTION:FINAL_SUMMARY:END -->
