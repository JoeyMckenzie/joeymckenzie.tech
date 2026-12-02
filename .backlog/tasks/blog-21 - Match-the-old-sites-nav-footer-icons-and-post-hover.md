---
id: BLOG-21
title: Match the old site's nav, footer, icons, and post hover
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T21:23:52Z'
updated_date: '2026-12-02T21:32:53Z'
labels:
  - frontend
  - design
dependencies: []
priority: medium
ordinal: 21000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Lowercase mono nav with no site heading and socials on the right, old-style footer (© line, amber slashes, lowercase links, social icons), an icon library, and post previews that fade the title colour on hover instead of highlighting the whole card.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Nav and footer match the old site's screenshots
- [x] #2 Post previews only change text colour on hover
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Nav: Astryx TopNav with no heading, lowercase Geist Mono items with an amber underline on the selected one, social icons on the right, and a bottom border. Footer: © line with amber / separators, lowercase rss/archive/colophon links, social icons. Icons from react-icons (fa6). Linked list rows fade only their text to amber on hover; static rows (uses, cv) don't change.
<!-- SECTION:FINAL_SUMMARY:END -->
