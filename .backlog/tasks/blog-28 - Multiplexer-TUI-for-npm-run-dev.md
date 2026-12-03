---
id: BLOG-28
title: Multiplexer TUI for npm run dev
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T23:52:38Z'
updated_date: '2026-12-02T23:55:40Z'
labels: []
dependencies: []
priority: medium
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Replace concurrently in the dev script with @laravel/multiplex so laravel dev shows a tabbed TUI (server, queue, vite, backlog) like artisan dev.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 laravel dev / npm run dev opens the multiplex TUI with server, queue, vite, and backlog tabs
- [x] #2 Non-TTY runs fall back to labelled inline output
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Swapped concurrently for @laravel/multiplex in npm run dev (which laravel dev runs). Tabs: backlog (backlog browser --no-open), server, queue, vite. Verified the TUI in tmux, q shuts everything down and frees 8000/5173/6420, and a non-TTY run falls back to labelled inline output.
<!-- SECTION:FINAL_SUMMARY:END -->
