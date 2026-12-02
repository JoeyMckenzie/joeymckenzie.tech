---
id: BLOG-17
title: Fail CI if Shiki reaches the client bundle
status: To Do
assignee: []
created_date: '2026-12-02T20:26:10Z'
labels:
  - frontend
  - performance
milestone: m-1
dependencies: []
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Shiki in the browser has been slow before. Highlighting happens at build time today; add a CI check on public/build so it stays that way.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 CI fails when public/build contains Shiki
<!-- AC:END -->
