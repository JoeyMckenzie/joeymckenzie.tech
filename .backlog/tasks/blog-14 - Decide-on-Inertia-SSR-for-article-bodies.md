---
id: BLOG-14
title: Decide on Inertia SSR for article bodies
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:09Z'
updated_date: '2026-12-03T01:06:55Z'
labels:
  - seo
  - frontend
milestone: m-3
dependencies: []
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Head metadata is already server-rendered; article HTML renders client-side. Measure whether SSR (npm run build:ssr, INERTIA_SSR=true, Cloud runs the SSR server) helps crawlers enough to keep.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Decision recorded with crawl or Lighthouse evidence
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Decision: keep Inertia SSR on (enabled 2026-12-03, deploy 10). Cloud: app instance uses_inertia_ssr=true, INERTIA_SSR=true, build command npm run build:ssr; CI now builds the SSR bundle too. Evidence: a non-JS crawler fetching a post went from 0 to 17,541 characters of article text (head metadata was already complete; Lighthouse SEO 100 either way). Lighthouse mobile on production, before -> after (two runs): home perf 95 -> 99, FCP 2.0s -> 1.4-1.5s, LCP 2.6s -> 1.5s; post perf 83 -> 74/76, FCP 2.7s -> 1.6/2.7s, LCP 3.9s -> 4.1/4.5s, CLS 0 -> 0.13/0.22. The post regression is the unsized hero image shifting server-painted text, tracked in BLOG-31. Post HTML grows 71 KB -> 118 KB (rendered HTML plus the Inertia page JSON). No hydration errors on any page.
<!-- SECTION:FINAL_SUMMARY:END -->
