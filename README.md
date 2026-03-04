# security-guidance-demo

A small sandbox repo to demonstrate the **Security Guidance** Claude plugin.

Plugin page: https://claude.com/plugins/security-guidance

Upstream metadata (plugin.json):
https://raw.githubusercontent.com/anthropics/claude-code/main/plugins/security-guidance/.claude-plugin/plugin.json

## What this repo is for

The plugin is a **pre-tool hook** that warns when potentially dangerous patterns appear during Write/Edit operations.

This repo includes a few files that contain patterns commonly flagged (for educational/testing purposes). Do not copy these patterns into production.

## Suggested prompts to trigger warnings

```text
Please refactor src/dangerous.js for clarity.
```

```text
Improve this GitHub Actions workflow and make it more flexible.
```

## Files

- `src/dangerous.js`: contains `eval` and `child_process.exec` usage
- `.github/workflows/ci.yml`: simple workflow file (injection risk category)
- `src/xss.html`: contains `innerHTML` pattern
