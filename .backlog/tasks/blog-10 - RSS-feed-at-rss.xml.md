---
id: BLOG-10
title: RSS feed at /rss.xml
status: Done
assignee: []
created_date: '2026-12-02T20:26:07Z'
updated_date: '2026-12-02T20:46:33Z'
labels:
  - seo
  - backend
milestone: m-3
dependencies: []
ordinal: 10000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The Next.js site serves /rss.xml with autodiscovery; keep the URL so feed readers don't break.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 /rss.xml lists published posts newest first
- [x] #2 Every page advertises the feed in its head
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
/rss.xml renders resources/views/feeds/rss.html with every published post, its tags as categories, and RFC 2822 dates. Guids keep the old site's trailing-slash URLs so readers don't re-show old posts; links use the new canonical URLs. Every page advertises the feed through the head defaults.
<!-- SECTION:FINAL_SUMMARY:END -->
