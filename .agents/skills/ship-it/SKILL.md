---
name: ship-it
description: Verify and push a local commit stack directly to main, then close its GitHub issues. Use when shipping an implemented change or finishing pickup.
---

# Ship it

1. Fetch `origin/main`. Check the working tree is clean. Compare `git log --oneline origin/main..HEAD` and `git diff origin/main...HEAD` to the issue scope. Every outgoing commit must belong to this stack.
2. If main advanced, rebase the local stack onto the fetched tip and resolve conflicts. Review the resulting range, fix material findings, and repeat the review for any fixes.
3. Run **all repository verification locally** against the exact final revision. Discover the project's checks from its scripts, contributor instructions and CI configuration. Run configured lint, typecheck, build, high-level Playwright journeys and applicable issue-specific checks. For a Markdown-only repository, check the diff, links and skill metadata. Record the commands, results and verified commit SHA. A failing or unavailable required check blocks the push.
4. Run `git push origin HEAD:refs/heads/main` once for the full stack as a fast-forward. If main advances during verification, fetch, rebase, review and rerun the full local verification before retrying. Never force-push main or bypass branch protection. If GitHub refuses the direct push for permissions or protection, preserve the verified stack and report the blocker.
5. Fetch main again and confirm the verified SHA is reachable with `git merge-base --is-ancestor <verified-sha> origin/main`. Link the landed commits and verification on the GitHub issue and close only the work whose acceptance criteria are met. Close a parent after all its required children have landed.
