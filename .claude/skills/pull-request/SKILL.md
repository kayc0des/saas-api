---
name: pull-request
description: Write a pull request title and description for the current branch in saas-api. Use when the user asks for a PR description, or to open a pull request. Based on the commits and diff against main.
---

# Pull request description

Write a title and description for a pull request from the current branch into `main`.

## Steps

1. Run `git branch --show-current` and `git log --oneline main..HEAD` to list the commits on this branch.
2. Run `git diff main...HEAD --stat`, then read the diff for the files that matter. Skip lockfiles and generated files when reading.
3. Run `npm run lint` and `npm run build`. Report the real result in the description. If either fails or you did not run it, say so. Never claim checks passed without running them.
4. Write the title and description using the template below. Output them in a code block so they can be copied.
5. Only run `gh pr create` if the user asks you to open the PR. Otherwise just give the text.

## Title

Conventional Commits style, imperative mood, 72 characters or fewer.
Example: `feat(ui): add landing page with logo and copy button`

## Description template

```markdown
## Summary

One or two sentences on what this PR does and why.

## Changes

- Bullet per meaningful change, grouped by area (UI, config, docs, deps).

## How to test

1. `npm install`
2. `npm run dev` and open http://localhost:3000
3. What to look for.

## Checks

- [ ] `npm run lint`
- [ ] `npm run build`

## Screenshots

Include for visible UI changes. Delete this section if there are none.

## Notes for reviewers

Anything risky, deliberately left out, or worth a closer look. Delete if empty.
```

Tick the check boxes only for checks you actually ran and that passed.

## Rules

- Describe what is in the diff. Do not invent changes, linked issues or test results.
- Lead with the outcome. Keep it short enough to read in under a minute.
- Do not paste file-by-file diffs. Group related changes.
- Flag anything a reviewer should know: new dependencies, config changes, removed files, breaking changes.
- Follow any pull request attribution instructions given for the session. Do not add attribution that was not asked for.
