---
id: BLOG-23
title: Replace Astryx with plain StyleX ported from the old site
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T22:24:57Z'
updated_date: '2026-12-02T22:44:58Z'
labels:
  - frontend
  - design
dependencies: []
priority: medium
ordinal: 23000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Joey wants to drop Astryx and build the site on plain StyleX: one tokens file for the theme, used everywhere, porting the old site's components to get pixel-for-pixel parity.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 No @astryxdesign packages, themes, or theme build remain
- [x] #2 Theme tokens live in one StyleX file and every page uses them
- [x] #3 Home, blog, post, and footer match the old site side by side
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Astryx removed (packages, themes/joey, astryx-themes.ts, theme:build, astryx-project skill). The old site's tokens.stylex.ts and components (header, footer, post card, badge, page header, section label, prose, reading progress, grain, reveal) are ported as Inertia components, and every page is rebuilt on them. Code blocks keep Tokyo Night, with the old language label and copy button added at build time. Posts get older/newer links. Fonts switched to Google's Geist variable builds. Screenshot diffs against joeymckenzie.tech: home, post, cv, archive, now, and the code block are within 0.02% (grain noise); /blog differs only by the unported search and tag filters (BLOG-24).
<!-- SECTION:FINAL_SUMMARY:END -->
