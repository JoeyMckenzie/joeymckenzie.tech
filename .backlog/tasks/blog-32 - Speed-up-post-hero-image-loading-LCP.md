---
id: BLOG-32
title: Speed up post hero image loading (LCP)
status: In Progress
assignee:
  - '@amp'
created_date: '2026-12-03T01:28:44Z'
updated_date: '2026-12-03T01:28:45Z'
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
- [ ] #1 Post LCP under Lighthouse mobile drops below the pre-SSR 3.9 s
- [ ] #2 Heroes keep their quality and natural aspect ratio
<!-- AC:END -->
