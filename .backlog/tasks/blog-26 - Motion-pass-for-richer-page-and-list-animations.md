---
id: BLOG-26
title: Motion pass for richer page and list animations
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T23:22:40Z'
updated_date: '2026-12-02T23:59:39Z'
labels:
  - frontend
  - design
dependencies: []
priority: medium
ordinal: 26000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After the Spotify widget is live-tested: add Motion (formerly Framer Motion) where it earns its weight, starting with the old site's animated /blog filter list (layout + exit animations), and look for other spots (view transitions, hover, reveal). Respect prefers-reduced-motion and keep it off routes that don't need it.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Filtered /blog list animates like the old site
- [x] #2 Reduced motion disables the animations
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added motion 14 to /blog only (~48 KB gzipped in the posts chunk). Filter visits preserve page state, so AnimatePresence keeps surviving posts mounted; leaving rows fade and fold their height, new rows unfold, so posts below and the footer slide instead of jumping. The old site's popLayout was tried first and dropped: popped rows let the list collapse at once, snapping the footer over the fading rows. Reduced motion sets duration 0 (verified: no intermediate heights) and j/k scrolling stops smoothing. CSS reveal() still does the first-load stagger.
<!-- SECTION:FINAL_SUMMARY:END -->
