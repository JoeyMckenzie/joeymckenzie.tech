---
id: BLOG-27
title: Install the Laravel CLI in the orb
status: Done
assignee:
  - '@amp'
created_date: '2026-12-02T23:33:55Z'
updated_date: '2026-12-02T23:33:55Z'
labels:
  - tooling
dependencies: []
priority: medium
ordinal: 27000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Joey wants the `laravel` CLI in the orb's terminal for app commands (laravel dev, route:list, queue:work, ...). Install it from https://laravel.com/install.sh in .agents/setup so every new orb has it.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 laravel --version works in a new orb terminal
- [x] #2 laravel runs the app's commands (route:list, list)
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added an install_laravel_cli step to .agents/setup (skipped once ~/.laravel/bin/laravel exists); the installer adds ~/.laravel/bin to ~/.bashrc and ~/.profile. Installed Laravel CLI 0.4.0 in the current orb and checked laravel --version, route:list, and list from a fresh login shell.
<!-- SECTION:FINAL_SUMMARY:END -->
