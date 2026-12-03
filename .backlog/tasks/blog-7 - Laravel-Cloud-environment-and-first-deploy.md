---
id: BLOG-7
title: Laravel Cloud environment and first deploy
status: Done
assignee: []
created_date: '2026-12-02T20:26:06Z'
updated_date: '2026-12-03T00:45:24Z'
labels:
  - infra
milestone: m-4
dependencies: []
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Create the Cloud app with a Postgres 19 database. Build: cargo build --release; npm ci && npm run build. Deploy: <binary> migrate --force && <binary> posts:import.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Build and deploy commands are set
- [x] #2 APP_NAME, TRUSTED_PROXIES=* and APP_URL are set
- [x] #3 First deploy serves every post
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Checked with the Laravel Cloud MCP on 2026-12-03. Environment production is running with push-to-deploy. Build: npm ci && npm run build && cargo build --release. Deploy: migrate --force then posts:import. All 33 posts return 200 and the sitemap lists 33. TRUSTED_PROXIES=* is set (per the Cloud thread); APP_URL is the laravel.cloud vanity domain, which changes at the DNS cutover (BLOG-9). Remaining: APP_NAME on Cloud is 'laravel-rust-blog', not 'joeymckenzie.tech' as in .env.example, so titles read 'Now · laravel-rust-blog' and og:site_name and the RSS title are wrong. Needs Joey's OK to change the production variable.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Production runs on Laravel Cloud (environment production, push-to-deploy). Set APP_NAME=joeymckenzie.tech and APP_URL=https://joeymckenzie.tech with the Cloud MCP on Joey's go-ahead, then deployed (deploy 9, succeeded 00:43 UTC). The APP_URL change also fixed the 400s after the DNS switch: in production the app only answers its APP_URL host. All 33 posts serve, and posts:import runs on every deploy.
<!-- SECTION:FINAL_SUMMARY:END -->
