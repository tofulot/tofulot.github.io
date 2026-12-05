---
title: A new site, written in Obsidian
date: 2026-12-05
description: Why I rebuilt this site, and how a post gets from my notes to here.
tags: [meta, web]
kind: thought
---

The last version of this site was a single button that said "Home", from 2023. It was time.

I wanted it to feel like a page from a notebook more than a template. So: paper, ink, a lot of empty space, very big words next to very small ones, and a few notes in the margins.

## How posts work

I already write everything in Obsidian, so posts are just Markdown files. I drop a note into the site's blog folder, push, and it's live a minute later. Wikilinks between notes still work, and ==highlights== get a marker.

> [!note]
> callouts show up as notes in the margin, like this one

## What's under it

Astro, building to plain static HTML. The animations are CSS, the fonts are self-hosted, and there's almost no JavaScript. It deploys from GitHub Actions to GitHub Pages.

More soon. The next few posts are about [[stale-edits|a bug in my coding agent]] and what it taught me.
