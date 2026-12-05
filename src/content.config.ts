import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Obsidian writes a list property as a YAML list, but a hand-typed one
// can be a single string. Accept both, and drop a leading "#".
const tagList = z
  .union([z.array(z.string()), z.string()])
  .nullish()
  .transform((v) =>
    (Array.isArray(v) ? v : v ? v.split(/[,\s]+/) : [])
      .map((t) => t.replace(/^#/, '').trim().toLowerCase())
      .filter(Boolean),
  );

// A post is one Markdown file in src/content/blog. Files starting with
// "_" are ignored, so _template.md can sit next to the posts.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.md' }),
  schema: z
    .object({
      title: z.string(),
      // Obsidian's date property ("2026-12-05"). `created` works too.
      date: z.coerce.date().optional(),
      created: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      description: z.string().optional(),
      tags: tagList,
      // "thought" for short notes, "project" for build logs and write-ups.
      kind: z.enum(['thought', 'project']).default('thought'),
      // Link a post to a project page by the project's file name.
      project: z.string().optional(),
      draft: z.boolean().default(false),
    })
    // Other Obsidian properties (aliases, cssclasses...) are allowed and ignored.
    .passthrough()
    .refine((p) => p.date ?? p.created, { message: 'Add a `date` property' })
    .transform((p) => ({ ...p, date: (p.date ?? p.created) as Date })),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Shown in the work list, e.g. "ai tool", "game", "hackathon".
      kind: z.string(),
      when: z.string(),
      year: z.number(),
      role: z.string(),
      team: z.string().optional(),
      stack: z.array(z.string()),
      outcome: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // A short scribble shown beside the project, Caveat-style.
      note: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
    }),
});

export const collections = { blog, projects };
