---
title: From 9 stale-file rejections to 0
date: 2026-12-04
description: A coding agent kept trying to edit files that had changed under it. Hashes fixed it.
tags: [substrate, agents, rust]
kind: project
project: substrate
---

My coding agent proposes an edit, and I approve it. Simple. Except sometimes the file had changed between the agent reading it and me clicking approve, and the edit was written against a version that no longer existed.

In one test run, 9 out of 60 patch calls got rejected for exactly that reason.

## The fix

Every edit now carries the hash of the file it was written against. Before anything touches disk, the current file is hashed again. If the two don't match, the edit is thrown out and the agent has to read the file again.

The part I'd missed the first time was the approval queue. An edit can sit waiting for me while something else changes the file. So the check happens at apply time, not when the edit is proposed.

> [!note]
> the bug was never in the agent, it was in the waiting

After the change: 0 stale-file rejections across the same 60 calls.

## What I took from it

Start from what the user sees. What I saw was "approved edit did something weird." Working backward from that, instead of forward from the agent's code, is what found it.
