---
id: BLOG-30
title: Pre-commit hooks with prek, zizmor, and enforced conventional commits
status: In Progress
assignee:
  - '@amp'
created_date: '2026-12-03T00:56:07Z'
updated_date: '2026-12-03T01:03:42Z'
labels:
  - tooling
dependencies: []
priority: medium
ordinal: 29000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Joey wants git hooks and quality tooling. Wire prek (https://prek.j178.dev) so commits run the checks CI already runs (cargo fmt, clippy pedantic with -D warnings, vp check, tsc) plus file hygiene hooks; lint GitHub Actions workflows with zizmor (https://docs.zizmor.sh); and enforce Conventional Commit messages (Joey asked for commitizen or any semantic commit enforcer) both locally and in CI, since local hooks only run where installed.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 prek config runs fmt, clippy, vp check, tsc, hygiene, and zizmor hooks on pre-commit
- [x] #2 A commit-msg hook rejects non-conventional commit messages
- [ ] #3 CI runs the hooks and checks pushed commit messages
- [x] #4 zizmor reports no findings on .github/workflows
- [x] #5 Orbs install prek and its hooks in .agents/setup; AGENTS.md documents the workflow
- [ ] #6 Dependabot opens weekly npm, Cargo, and GitHub Actions updates with conventional commit messages
- [x] #7 A pre-push hook runs npm audit and cargo audit
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. prek.toml at the repo root: builtin hygiene hooks, local system hooks for cargo fmt, clippy, vp check, tsc; zizmor via zizmorcore/zizmor-pre-commit; commitizen commit-msg hook.
2. Fix zizmor findings in ci.yml.
3. CI: a Hooks job running prek (skipping hooks the Rust/Frontend jobs already run) and a commit-message check over the pushed range.
4. .agents/setup installs prek and runs prek install; AGENTS.md documents hooks and conventional commits.

5. (Joey, mid-task) Add .github/dependabot.yml for npm and Cargo (and Actions, which the SHA pins need) and pre-push npm audit / cargo audit hooks.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified locally: prek run --all-files passes; a non-conventional message is rejected by commit-msg (and the orb's global prepare-commit-msg co-author trailer still applies via the forwarding hook); a misformatted src/app.rs is blocked by cargo fmt; prek run --stage pre-push runs npm audit and cargo audit, both clean; zizmor reports no findings after pinning actions to SHAs and setting persist-credentials: false. cargo-audit installs from the rustsec release binary in .agents/setup; Joey needs prek and cargo-audit installed locally.
<!-- SECTION:NOTES:END -->
