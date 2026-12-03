---
id: BLOG-9
title: Move joeymckenzie.tech DNS from Cloudflare Pages to Laravel Cloud
status: In Progress
assignee:
  - '@amp'
created_date: '2026-12-02T20:26:07Z'
updated_date: '2026-12-03T00:39:04Z'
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
Checked with the Laravel Cloud MCP on 2026-12-03. joeymckenzie.tech was added to the production environment as the root domain at 00:36 UTC: hostname verified, SSL pending, origin pending. Public DNS still resolves to Cloudflare proxy IPs, and the live domain still serves the old Next.js site. Remaining for cutover: point the Cloudflare DNS record at Cloud per Cloud's domain instructions (Joey, in Cloudflare), wait for SSL and origin to turn active, set APP_URL=https://joeymckenzie.tech so canonicals, the sitemap, and RSS use it, decide on www, then retire the Pages project.
<!-- SECTION:NOTES:END -->
