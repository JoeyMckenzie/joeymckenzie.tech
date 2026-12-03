---
id: BLOG-33
title: Mobile page transitions jolt on iOS (WebKit view transition offset)
status: Done
assignee:
  - '@amp'
created_date: '2026-12-03T01:44:30Z'
updated_date: '2026-12-03T01:44:36Z'
labels:
  - frontend
  - bug
milestone: m-1
dependencies: []
references:
  - https://bugs.webkit.org/show_bug.cgi?id=285400
  - https://bugs.webkit.org/show_bug.cgi?id=330927
priority: medium
ordinal: 33000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Joey reports a slight jolt/abrupt snap when navigating between pages on mobile (Chrome on iPhone, which runs WebKit). Frame-by-frame review of his recording: when a route change starts, the pinned header disappears and the old page content jumps up about 80px under the address bar, holds there for ~0.4s without the intended fade, then the new page snaps back into place. WebKit positions the ::view-transition pseudo tree without the browser toolbar insets (no snapshot containing block, WebKit bugs 285400 and 330927), so every named snapshot (page, site-header, nav-active, hero morphs) is drawn offset from the live page.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Navigating between pages on iOS (Safari and Chrome) no longer jumps or snaps
- [x] #2 Desktop and Android keep the existing route view transitions
- [x] #3 Reduced motion and /blog filter visits behave as before
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Reproduce in the iOS Simulator against the live site. 2. Fix in resources/js/app.tsx where the viewTransition visit option is set. 3. Verify in the iOS Simulator and desktop Chromium, run checks, commit.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Reproduced in the iOS 26.2 Simulator: Safari with the top address bar shows the old page at the wrong scroll position from a scrolled page, and the new page slides in from the wrong side. Joey's recording (Chrome on iPhone, which runs WebKit) shows the header vanishing and the page jumping ~80px under the toolbar. Fix: app.tsx skips viewTransition on iOS (iPhone/iPad/iPod UA, or a Mac UA with touch points for iPadOS). Verified: on iOS Simulator Safari, startViewTransition ran 0 times across visible-tab navigations and the recordings show no jump; desktop Chromium still ran 2 of 2; Chromium with an iPhone UA ran 0.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
On iOS, route changes now swap instantly with each page's reveal() entrance instead of a view transition, because WebKit draws view transition snapshots offset by the toolbar insets and scroll position (WebKit 285400, 330927). Desktop and Android keep the fade, header pin, nav slide, and hero morph. Revisit when WebKit implements the snapshot containing block.
<!-- SECTION:FINAL_SUMMARY:END -->
