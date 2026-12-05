---
title: Substrate
summary: A macOS coding workspace where a local Rust agent edits your project and you approve every change.
kind: ai tool
when: Nov 2026 – now
year: 2026
role: Solo. Design, Rust agent, desktop app, releases.
stack: [Rust, Electron, React, TypeScript, SQLite, GitHub Actions]
outcome:
  - Five public releases, latest v0.4.0 for Apple Silicon. MIT licensed.
  - Hash-checked edits took stale-file rejections from 9 to 0 across 60 patch calls.
  - A run that edits files can't finish until a check passes on the current revision.
links:
  - { label: repo, href: 'https://github.com/tofulot/Substrate' }
  - { label: releases, href: 'https://github.com/tofulot/Substrate/releases' }
note: my main thing right now
featured: true
order: 1
---

You open a project folder and describe a change. A local Rust agent picks the files that matter, calls the model, and streams edits back. Nothing touches disk until you review the patch. Shell commands wait for your approval, and you watch their output live. Past conversations and Git diffs are one click away.

## How it's put together

The Electron app talks to the Rust harness over newline-delimited JSON-RPC on stdio. The harness is split into crates: the agent loop and verification, jobs and approvals, context snapshots and ranking, model clients, tools (files, Git, shell, web), and SQLite storage. Repo snapshots are versioned and deduplicated by content hash.

## Decisions I'd make again

**The agent isn't allowed to say it's done.** A run that edits files can't finish until a check passes on the current workspace revision. Any later edit throws out the earlier evidence, and a "done" that arrives too early is discarded. There's an optional isolated mode on macOS: a read-only checkout, a fresh home and temp folder, and no network.

**Send less code.** Files are ranked locally on paths and identifiers first. Only when that isn't enough does a reranking model look at up to 128 candidates, and if it fails the local ranks still stand. Everything is packed into a 512 KiB budget.

**Never apply a stale edit.** Every edit carries the hash of the file it was written against, including edits that sat waiting for approval while the file changed. After that fix, stale-file rejections went from 9 to 0 across 60 patch calls.

## Testing

Unit, integration and desktop smoke tests, plus local API fixtures so the checks run without live model calls. There are 30 scripted cases for the context ranking alone. After v0.4.0 I did a full review pass and filed 32 issues against my own project.
