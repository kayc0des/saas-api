---
name: commit-message
description: Write a commit message for the staged changes in saas-api. Use when the user asks for a commit message, or to commit staged files. Produces a Conventional Commits message from the staged diff only.
---

# Commit message

Write a commit message for what is **staged**, nothing else.

## Steps

1. Run `git diff --cached --stat` to see which files changed, then `git diff --cached` for the details. Skip generated files such as `package-lock.json` when reading the diff, but still account for them in the summary.
2. Run `git log --oneline -10` to match the existing style.
3. If unrelated changes are staged together, say so and suggest splitting them. Point out anything that looks unintended (for example `.env` files, `.claude/` settings, build output).
4. Write the message using the format below. Output it in a code block.
5. Only run `git commit` if the user asks you to commit. Otherwise just give the message.

## Format

```
<type>(<optional scope>): <summary>

<optional body>
```

- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- **Scope** is optional. Useful scopes here: `ui`, `fonts`, `readme`, `deps`, `config`.
- **Summary:** imperative mood ("add", not "added"), lower case after the type, no trailing full stop, 72 characters or fewer.
- **Body:** add one only when the change needs explaining. Explain what changed and why, not how. Use short bullets for several distinct changes. Wrap lines at about 72 characters.
- Mention breaking changes in the body with a `BREAKING CHANGE:` line.

## Rules

- Describe only what is in the staged diff. Do not invent changes, issue numbers or reasons.
- Do not mention file paths unless they are the point of the change.
- One commit message, not several options, unless the user asks for options.
- Follow any commit attribution instructions given for the session. Do not add attribution that was not asked for.
