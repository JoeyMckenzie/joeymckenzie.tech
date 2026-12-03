---
id: BLOG-32
title: Speed up post hero image loading (LCP)
status: Done
assignee:
  - '@amp'
created_date: '2026-12-03T01:28:44Z'
updated_date: '2026-12-03T01:42:11Z'
labels:
  - frontend
  - performance
dependencies: []
priority: medium
ordinal: 32000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After SSR (BLOG-14) and reserved hero space (BLOG-31), a post's LCP is the hero image download: Lighthouse mobile LCP 4.5 s on /blog/artisanally-laravibing vs 3.9 s before SSR. Find where the time goes (discovery, priority, bytes) and fix it, e.g. preload/fetchpriority and smaller responsive variants built at content build time.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Post LCP under Lighthouse mobile drops below the pre-SSR 3.9 s
- [x] #2 Heroes keep their quality and natural aspect ratio
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Shipped in 6cfe3ec. Cause on typical posts was contention, not bytes: the 11 KB hero started alongside ~320 KB of below-fold article images, the app JS, CSS, and fonts, so on throttled mobile it waited (Load Delay 1.9 s) and FCP slipped. Fixes: article images get loading=lazy decoding=async at content build; the hero gets fetchpriority=high; the content build writes 128/640/1280/1536 WebP copies of each hero (sharp, git-ignored, uploaded by posts:import); the post hero uses them in a srcset with sizes, and cards use the 128 copy for 64px thumbnails. Lighthouse mobile on production: artisanally-laravibing LCP 4.5 s -> 2.6/2.8 s, perf 79-80 -> 91-93; the 4000x2250 hero post (1.4 MB -> 53 KB on phones) LCP 3.0/3.6 s (11.4 s before, measured locally). 2x desktop loads the 1536 copy; quality checked by screenshot.
<!-- SECTION:FINAL_SUMMARY:END -->
