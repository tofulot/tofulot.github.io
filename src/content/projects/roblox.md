---
title: Roblox games & assets
summary: Seven years of building and selling on Roblox, from gameplay code to the 3D models.
kind: games
when: 2019 – now
year: 2025
role: Independent developer. Technical design, Luau gameplay, UI, 3D.
stack: [Luau, Roblox Studio, Rojo, Blender, MicroProfiler]
outcome:
  - Games with 3M+ combined visits.
  - Asset sales of $10K to $15K in peak years, used in experiences with 10M+ visits.
  - Lower mobile memory on a procedural voxel mountain for a 1 to 2 FPS cost.
note: where it all started
featured: true
order: 2
---

I started making Roblox games in 2019 and haven't stopped. I've led the technical design and code conventions on arcade, FPS and roleplay games, including RPG World and Goblin Dungeon, and done the gameplay code, the UI and a lot of the 3D assets myself.

## The voxel mountain

One game had a procedurally generated voxel mountain that ran fine on desktop and fell over on phones. I traced it with MicroProfiler and on-device tests, then added level of detail and streaming settings per platform. Mobile memory came down, and the frame rate cost was 1 to 2 FPS.

## Movement that feels instant

Players feel latency before they can name it. I moved movement to client-side prediction with server-authoritative rollback, so your character responds right away and the server still has the final say.

## Selling to other developers

Along the way I started selling game assets to other developers. In the best years that was $10K to $15K, and the assets ended up in experiences with more than 10M combined visits.
