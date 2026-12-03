---
id: BLOG-15
title: Fix broken video links in older posts
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:09Z'
updated_date: '2026-12-03T00:35:20Z'
labels:
  - content
  - bug
milestone: m-1
dependencies: []
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Several posts link /assets/blog/*.webm and *.mp4 that neither site ships. Find the files or drop the links.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 No post links a missing file
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Recovered all five missing videos from the old site's git history (deleted in its 2026 asset migration) into content/images/blog/<post>/ and pointed the links at /images/..., so posts:import uploads them to the public disk (R2 on Cloud). The content build now fails when a post links a missing /images file or media under any other root path. Verified each link on the running app returns 200 with the video's content type and original byte size.
<!-- SECTION:FINAL_SUMMARY:END -->
