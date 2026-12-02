---
id: BLOG-1
title: Set up Amp orbs with Postgres 19, Backlog.md, and Playwright
status: Done
assignee: []
created_date: '2026-12-02T20:26:04Z'
labels:
  - tooling
milestone: m-0
dependencies: []
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
.agents/setup installs Postgres 19 (matching Laravel Cloud), Rust, Node dependencies, Backlog.md, and Chromium, then builds, migrates, and imports posts. .amp/services.yaml serves the blog and the Backlog board as portals.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Setup is idempotent; the app service imports posts with the portal URL before serving.
<!-- SECTION:FINAL_SUMMARY:END -->
