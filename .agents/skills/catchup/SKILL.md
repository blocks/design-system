---
name: catchup
description: Figure out what's changed since we last worked on something and what's left to do. Use when asked to catch up on a ticket, branch, PR, or stack, or to see where we left off.
---

# Catch up

Figure out whether the next thing we planned to do still makes sense.

Catching up is read-only. Leave the code, branches, PRs, and tickets alone.

## Where did we leave off?

Start with the work the user mentioned. Otherwise use the current thread and checkout.

Read enough of the ticket, discussion, or handoff to understand what we were trying to do, what we'd already figured out, and where we stopped.

## What's changed since?

Check the latest code on the target branch and follow the affected flow. If the PR merged, see what changed after it landed. If it's still open, ask what would be broken or missing if we never merged it.

Compare that with the work in progress, including local changes. Look for other work that solves the same problem. If someone else has a fix up for review, link to it and say what's left for us to do.

For a stack, start at the bottom. Find the first change we still need and check whether the rest of the stack still depends on it.

Check which revision the tests and review covered. Call out anything you couldn't verify that would change your recommendation.

## What's left?

Lead with what matters now. If the plan changed, explain why and link to the code, PR, or decision that changed it. Skip the play-by-play.

Give one concrete next step. If we're done, say so and stop.
