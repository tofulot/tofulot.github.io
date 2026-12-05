# tofulot.github.io

My portfolio and blog. Built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Write a post

Posts are Markdown files in `src/content/blog/`. Write in Obsidian, then copy the note in (or point an Obsidian folder at it). The file name becomes the URL: `my-post.md` → `/blog/my-post/`.

```yaml
---
title: My post
date: 2026-12-05          # Obsidian's date property. `created` works too.
description: One sentence for the list and link previews.
tags: [rust, agents]
kind: thought             # or: project
project: substrate        # optional: links the post to /work/substrate/
draft: true               # optional: hidden on the live site
---
```

Obsidian syntax works: `[[other-post]]` and `[[other-post|label]]` links, `![[photo.jpg]]` images (put the file in `public/attachments/`), `==highlights==`, and callouts (`> [!note]`), which turn into notes in the margin. `src/content/blog/_template.md` has all of it.

## Edit everything else

- About, experience, education, awards, skills, links, email: `src/data/site.ts`
- Projects: one file each in `src/content/projects/`. Add `cover: ./images/x.png` for a screenshot.
- Look and feel: `src/styles/global.css`

## First deploy

In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**. After that, every push to `main` deploys.
