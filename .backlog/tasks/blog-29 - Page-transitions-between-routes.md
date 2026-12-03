---
id: BLOG-29
title: Page transitions between routes
status: Done
assignee:
  - '@amp'
created_date: '2026-12-03T00:12:57Z'
updated_date: '2026-12-03T00:16:54Z'
labels:
  - frontend
dependencies: []
priority: medium
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Animate navigation between Inertia pages (Joey, after the Motion filter pass). Keep the nav and footer still, animate only the page content, respect prefers-reduced-motion, and don't fight the CSS reveal() entrances or the /blog filter animation.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Navigating between routes animates the page content, not the nav or footer
- [x] #2 Reduced motion disables the transition
- [x] #3 Filter visits on /blog and back/forward navigation still work
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Ported the old site's route view transitions onto Inertia's viewTransition visit option, set globally via defaults.visitOptions for visits that don't preserve state and not under reduced motion. Content (named page) fades/lifts, the header stays pinned, the nav underline slides, and a post card's thumbnail morphs into the post hero. Verified by hooking startViewTransition: page navs start and finish, /blog filter clicks and reduced motion start none, Back still works (instant swap). Recording reviewed: no flicker or ghosting.
<!-- SECTION:FINAL_SUMMARY:END -->
