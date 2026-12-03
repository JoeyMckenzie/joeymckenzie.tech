---
id: BLOG-9
title: Move joeymckenzie.tech DNS from Cloudflare Pages to Laravel Cloud
status: In Progress
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:07Z'
updated_date: '2026-12-03T00:45:24Z'
labels:
  - infra
milestone: m-4
dependencies: []
ordinal: 9000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Cut the domain over once the Cloud deploy is verified, keeping the Pages deploy as rollback.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Domain serves from Cloud over HTTPS
- [ ] #2 Old Pages project is retired
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03: Joey pointed Cloudflare at Cloud. Requests for joeymckenzie.tech got 400 from the app because APP_URL was still the laravel.cloud host (production only answers the APP_URL host). Set APP_URL=https://joeymckenzie.tech and redeployed; real visitors now get 200 and the live domain serves the new site, Spotify footer included. The laravel.cloud vanity URL now 400s except /up, which Cloud's kube probes hit and still returns 200. Remaining: Cloud still shows SSL and origin pending for the domain (the site works through Cloudflare meanwhile); confirm they turn active, decide on www, then retire the Cloudflare Pages project.
<!-- SECTION:NOTES:END -->
