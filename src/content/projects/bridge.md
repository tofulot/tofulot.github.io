---
title: Bridge
summary: A desktop app that lets beginners use coding agents on Roblox games without losing the thread between sessions.
kind: ai tool
when: Jul – Aug 2026
year: 2026
role: Solo.
stack: [Electron, React, TypeScript, Git worktrees, Rojo]
outcome:
  - Parallel agents, each in its own Git worktree.
  - Project rules and notes that carry over between agent sessions.
featured: true
order: 4
---

Coding agents forget everything between sessions, and Roblox projects are full of decisions that aren't in the code: which packages to use, naming rules, what was tried already. Bridge keeps those rules and notes in one place and hands them to every agent session.

It runs several agents at once, each in its own Git worktree so they can't step on each other. Progress is tracked against a checklist, and Rojo switches which build Roblox Studio is looking at.
