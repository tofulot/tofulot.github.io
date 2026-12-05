---
title: Rebrowse
summary: A browser assistant that learns a task from one demonstration and replays it as a reusable skill.
kind: hackathon
when: Nov 2026
year: 2026
role: Built the core app. Team of three.
team: AIE Code Summit 2026 Hackathon, San Francisco
stack: [TypeScript, Playwright, multimodal models]
outcome:
  - Built in 6 hours at my first in-person hackathon.
  - One of 3 high schoolers among 484 accepted participants.
links:
  - { label: gallery, href: 'https://cerebralvalley.ai/e/aie-code-2026-hackathon/hackathon/gallery/24' }
featured: true
order: 3
---

You do a task in the browser once. Rebrowse watches, then turns it into a skill with parameters you can run again with different inputs.

It keeps context across tabs with browser events, sampled screenshots and a rolling summary of the task, so it doesn't have to resend the whole history to the model on every step. When something it needs is missing, it stops and asks.

The rule we built around was learn, verify, act. A new skill has to be reviewed before it can run. Keystrokes are never recorded, and sensitive parts of the screen are masked.
