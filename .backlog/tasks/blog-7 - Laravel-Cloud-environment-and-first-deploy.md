---
id: BLOG-7
title: Laravel Cloud environment and first deploy
status: To Do
assignee: []
created_date: '2026-12-02T20:26:06Z'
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
- [ ] #1 Build and deploy commands are set
- [ ] #2 APP_NAME, TRUSTED_PROXIES=* and APP_URL are set
- [ ] #3 First deploy serves every post
<!-- AC:END -->
