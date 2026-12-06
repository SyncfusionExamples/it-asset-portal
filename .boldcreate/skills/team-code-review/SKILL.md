---
name: team-code-review
description: Review a branch against the IT Asset Portal team's checklist. Use when asked to review changes or a pull request.
---

# Team code review

Review the changes on the current branch compared with master.

1. List the changed files with `git diff --stat master...HEAD`.
2. Check every change against `references/checklist.md`.
3. Report each finding by severity (Blocker, Should fix, Nice to have) with the file and line, the problem and a suggested fix.
4. End with a one-line verdict: ready to merge, or not ready to merge yet.

Never approve the pull request. A person approves.
