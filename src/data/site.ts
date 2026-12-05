// Everything about you that isn't a project or a post lives here.
export const site = {
  name: 'tolui',
  fullName: 'Tolui Gantumur',
  title: 'Tolui Gantumur: software, AI tools and games',
  description:
    'Tolui Gantumur builds software end to end: a macOS AI coding app with a Rust agent, Roblox games past 3M visits, and hackathon projects. Seattle area.',
  place: 'Seattle area',
  // Shown next to the pulsing dot in the header. Keep it short.
  now: 'building Substrate, a macOS coding agent',
  // Leave email empty to hide it. Set it to show a mailto link on the site.
  email: 'tofulot@gmail.com',
  links: [
    { label: 'github', href: 'https://github.com/tofulot' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/tolui-gantumur' },
  ],
  // Drop a PDF at public/resume.pdf and set this to '/resume.pdf'.
  resume: '',
};

export const about = {
  lede:
    "I'm Tolui, a high school senior in the Seattle area studying computer science through Running Start at Bellevue College. I've been shipping software since 2019.",
  body: [
    'It started with Roblox games, which have now passed 3M visits, and game assets I sold to other developers. At fifteen I ran a paid game-server hosting business, and shut it down when the server bills outran the revenue.',
    'Lately I build AI developer tools, mostly a macOS coding workspace with a local Rust agent. I like work where computers, math and business meet, and I tend to debug by starting from what the user actually sees.',
  ],
  notes: [
    ['making', 'a macOS coding agent'],
    ['aiming for', 'software, AI, data and quant work'],
    ['clubs', 'AI Club, Econ Club, DECA'],
    ['off screen', 'tennis, wrestling, track'],
  ] as [string, string][],
};

export type Job = { when: string; what: string; where: string; notes: string[] };

export const experience: Job[] = [
  {
    when: '2019 – now',
    what: 'Independent Roblox developer',
    where: 'self-employed',
    notes: [
      'Gameplay in Luau, UI and 3D assets for arcade, FPS and roleplay games with 3M+ combined visits. Led technical design and codebase conventions.',
      'Cut mobile memory on a procedural voxel mountain with LOD and platform-specific streaming, for a cost of 1 to 2 FPS. Traced with MicroProfiler and on-device tests.',
      'Client-predicted movement with server-authoritative rollback, to cut felt latency.',
      'Sold game assets to other developers: $10K to $15K in peak years, used in experiences with 10M+ combined visits.',
    ],
  },
  {
    when: '2022 – 23',
    what: 'Game server hosting',
    where: 'founder, solo',
    notes: [
      'Built and ran a paid hosting service for Minecraft, Rust and ARK servers: VPS infrastructure, Pterodactyl per-customer allocation, the website and Stripe billing.',
      'Shut it down when infrastructure costs outran revenue.',
    ],
  },
];

export const education = [
  {
    when: '2026 – 27',
    what: 'AA&S, Computer Science',
    where: 'Bellevue College (Running Start)',
  },
  { when: '– 2027', what: 'High school diploma', where: 'Issaquah High School' },
];

export const awards = [
  {
    when: '2026',
    what: 'USA Economics & Business Olympiad',
    where: 'Distinguished Honor Roll, Round 2 qualifier',
  },
  { when: '2026', what: 'AP Scholar with Distinction', where: 'College Board' },
  {
    when: '2026',
    what: 'AIE Code Summit Hackathon, San Francisco',
    where: 'one of 3 high schoolers among 484 participants',
  },
];

export const skills: [string, string][] = [
  ['languages', 'Rust, TypeScript, JavaScript, Python, Luau, SQL'],
  ['apps', 'Electron, React, SQLite, desktop apps, REST APIs'],
  ['ai / ml', 'agents, context selection and reranking, PyTorch, Transformers'],
  ['testing', 'unit and integration tests, API fixtures, Playwright, cost benchmarks'],
  ['infra', 'Linux, VPS, Git, GitHub Actions, macOS release packaging'],
  ['games', 'Roblox Studio, Rojo, Blender, MicroProfiler, Phaser'],
];
