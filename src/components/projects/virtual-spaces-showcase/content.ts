const image = (name: string) => `/assets/projects/virtual-office/${name}`

export type Stat = {
  value: string
  unit: string
  label: string
}

export type Scene = {
  id: string
  name: string
  index: string
  kicker: string
  title: string
  body: string
  facts: Array<[string, string]>
  modes: Array<{ id: string; label: string; src: string }>
  hotspots: Array<{ x: number; y: number; title: string; body: string }>
}

export const project = {
  name: "Virtual Spaces",
  year: "2026",
  label: "Case study · local-first developer tool",
  title: "A 3D office that shows what your coding agents are doing.",
  titleParts: ["A 3D office that shows what your ", "coding agents", " are doing."],
  lede: "Virtual Spaces reads the logs, databases and process table that local agent tools leave behind, then turns them into a place you can watch. Agents claim desks, quiet tools sleep in recharge pods, dev servers start from inside the scene, and characters trade short, activity-aware lines. Nothing leaves the machine.",
  meta: [
    { label: "Role", value: "Design, frontend, local backend — solo" },
    {
      label: "Stack",
      value: "React 18 · React Three Fiber · three.js · Rust · Tauri 2",
    },
    { label: "Runtime", value: "Rust (Axum) on 127.0.0.1 · no Node, no cloud" },
    { label: "Year", value: "2026" },
  ],
}

export const hero = {
  shots: {
    day: image("day-showcase.webp"),
    clean: image("clean-showcase.webp"),
  },
  caption:
    "Office, day. Every character on the floor is an agent OpenCode reported in the last 24 hours.",
  cleanCaption:
    "Clean view (H). Same scene, every overlay hidden — how the screenshots are taken.",
}

export const stats: Stat[] = [
  { value: "11.4k", unit: "lines", label: "of React across 58 modules" },
  {
    value: "6",
    unit: "routes",
    label: "local Rust HTTP endpoints, zero services to install",
  },
  {
    value: "57",
    unit: "nodes",
    label: "hand-authored walk graph, no physics engine",
  },
  { value: "0", unit: "calls", label: "outbound network requests at runtime" },
]

export const story = {
  label: "01 — Why",
  title: "Agent tools are powerful and completely invisible.",
  body: "When you run a coding agent, the interesting part is hidden: which session is busy, which one is waiting on you, what is actually running on this machine. That state already sits in log files, a database and a process table, so the app reads it locally and turns it into a room you can glance at.",
  chips: ["Local only", "Windows first", "No new dependencies", "No telemetry"],
}

export const scenes: Scene[] = [
  {
    id: "office",
    name: "Office",
    index: "01",
    kicker: "The floor plan",
    title: "Nine rooms from one module",
    body: "The plate outline, walls, doors, desk rows and walk graph all live in officeFloorplan.js. Nothing else in the scene is allowed to declare a wall.",
    facts: [
      ["Rooms", "9"],
      ["Claimable seats", "17"],
      ["Walk nodes", "57"],
    ],
    modes: [
      { id: "day", label: "Day", src: image("day-showcase.webp") },
      { id: "night", label: "Night", src: image("night-showcase.webp") },
      { id: "clean", label: "Clean", src: image("clean-showcase.webp") },
    ],
    hotspots: [
      {
        x: 37,
        y: 44,
        title: "Six claimable desks",
        body: "Every cubicle renders whether or not it has an owner. The chair is tucked and the monitor dark until an agent claims the seat.",
      },
      {
        x: 50,
        y: 52,
        title: "The espresso bar",
        body: "An idle agent walks to the break room instead of standing at an empty desk. Presence means activity, not just an open window.",
      },
      {
        x: 81,
        y: 52,
        title: "Terrace court",
        body: "Three synthetic visitors play tennis here. They hold no seat, never reach the bridge and are not claimable.",
      },
      {
        x: 19,
        y: 46,
        title: "Walls that drop",
        body: "An outer wall whose outside face points at the camera collapses to a 0.14 m kerb, so the default view sees into every room. Internal walls never cut.",
      },
      {
        x: 15,
        y: 88,
        title: "Activity log",
        body: "Scene changes, tool transitions and bridge events, newest first — the same facts the room is built from, in text.",
      },
    ],
  },
  {
    id: "tools",
    name: "Tools Wing",
    index: "02",
    kicker: "Live status",
    title: "One bay per tool, lit only when it works",
    body: "Bays come from config, so the default trio is hand-placed and a fourth tool simply gets a fourth bay. The medallion is the status; the operator is the presence and occasional voice.",
    facts: [
      ["Bays", "1 per tool"],
      ["Statuses", "7"],
      ["Poll", "2 s"],
    ],
    modes: [
      { id: "day", label: "Day", src: image("tools-wing-showcase.webp") },
    ],
    hotspots: [
      {
        x: 13,
        y: 56,
        title: "Recharge pods",
        body: "A tool that is idle or closed sleeps here. Its pod stays occupied until the process comes back, so absence is legible.",
      },
      {
        x: 66,
        y: 61,
        title: "A working bay",
        body: "Lights, arc and operator appear only while the tool is actually working. A leftover console cannot fake it.",
      },
      {
        x: 66,
        y: 39,
        title: "Status medallion",
        body: "One of seven states: running, waiting, recent, idle, closed, unknown, offline. Each has its own colour and label.",
      },
      {
        x: 53,
        y: 48,
        title: "A closed bay",
        body: "Codex reads as closed because no Codex process is running — not because its logs are old.",
      },
      {
        x: 65,
        y: 16,
        title: "Live status board",
        body: "Fed by a two-second poll that stops entirely while the tab is hidden. No client attached means no collection at all.",
      },
    ],
  },
  {
    id: "farm",
    name: "Farm",
    index: "03",
    kicker: "Same engine, new world",
    title: "Proof the scene data is really data",
    body: "The farm reuses the character rigs, the router and the theme, and changes only its own data module. It is the test that nothing about the office is hard-coded.",
    facts: [
      ["Animals", "2 pigs · 3 hens"],
      ["Props", "Merged meshes"],
      ["Router", "Shared"],
    ],
    modes: [{ id: "day", label: "Day", src: image("farm-showcase.webp") }],
    hotspots: [
      {
        x: 30,
        y: 25,
        title: "Windmill",
        body: "Animated on the same frame loop as the characters. There is no physics engine anywhere in the scene.",
      },
      {
        x: 18,
        y: 50,
        title: "Solar array",
        body: "Four panels, one merged mesh. Merged vertex-coloured geometry is how every prop in every scene stays cheap.",
      },
      {
        x: 26,
        y: 56,
        title: "Vera's route",
        body: "Each farm role has its own idle spots. Vera checks the beds, Atlas checks the pens, Nova checks the array.",
      },
      {
        x: 78,
        y: 54,
        title: "Pig pen",
        body: "Animals wander inside the same walk graph the humans use, so nothing ever leaves its pen.",
      },
      {
        x: 65,
        y: 82,
        title: "Chicken run",
        body: "Same router, same tick, same day/night palette — a second world for the cost of one data file.",
      },
    ],
  },
]

export const architecture = {
  label: "03 — How it works",
  title: "No Express. No WebSocket. No external runtime.",
  body: "One embedded Rust server answers every /api/* route on 127.0.0.1 inside the desktop app—and Vite proxies /api to it during development. It reads the machine and returns derived state: never raw log lines, never arbitrary file paths, never commands from the request.",
  tiers: [
    {
      kicker: "In the tab",
      title: "One canvas, many scenes",
      items: [
        "React 18 + React Three Fiber",
        "Lazy-loaded scene subtrees",
        "HTML/CSS overlay panels",
        "Theme + roster in one store",
      ],
    },
    {
      kicker: "Local server",
      title: "Six Rust endpoints",
      items: [
        "GET /api/tools/status",
        "GET + POST /api/projects",
        "GET + PATCH /api/config",
        "GET /api/resources · /api/office",
        "GET /api/memes/<file>",
      ],
    },
    {
      kicker: "On the machine",
      title: "Read, derive, answer",
      items: [
        ".local/settings.json",
        "Agent logs + rusqlite (read-only)",
        "sysinfo + process table",
        "Job Object dev-server lifecycle",
      ],
    },
  ],
  flows: [
    { from: 0, to: 1, label: "poll 2s" },
    { from: 1, to: 2, label: "read-only" },
  ],
  note: "A request returns the current snapshot immediately and starts a refresh only when it is stale. No client attached, no work done.",
}

export const stack = {
  label: "04 — Stack",
  title: "A short dependency list, on purpose.",
  body: "A lean frontend paired with a native Rust backend. Each piece is here because the alternative was heavier or less reliable.",
  groups: ["Frontend", "3D", "Local backend", "Desktop"],
  items: [
    {
      name: "React 18",
      group: "Frontend",
      why: "Every panel is plain HTML over the canvas, so text stays crisp, selectable and readable by a screen reader.",
    },
    {
      name: "React Three Fiber",
      group: "3D",
      why: "The scene is a React tree. Theme, roster and status are the same state the overlays read — no bridge between the UI and the world.",
    },
    {
      name: "three.js",
      group: "3D",
      why: "Rooms and props merge into a handful of vertex-coloured meshes: no textures, one shadow map, no per-prop model loads.",
    },
    {
      name: "Rust + Axum",
      group: "Local backend",
      why: "A single embedded HTTP server on 127.0.0.1 serves both the built UI and all six /api/* routes — no Node runtime required.",
    },
    {
      name: "rusqlite + sysinfo",
      group: "Local backend",
      why: "Bundled SQLite reads OpenCode's database read-only, sysinfo samples CPU/RAM/GPU in-process, and Windows Job Objects clean up child dev servers.",
    },
    {
      name: "Tauri 2",
      group: "Desktop",
      why: "WebView2 shell around the Rust backend with no Chromium or Node bundle. One codebase, ~23 MB standalone installer.",
    },
  ],
}

export const notes = {
  label: "05 — Worth knowing",
  title: "Four things that make it feel alive.",
  body: "The plain-English version of what was actually difficult, without a diagram.",
  items: [
    {
      index: "01",
      title: "The walls get out of the way",
      body: "Four solid walls hide every room. The outer wall that faces the camera drops to a low kerb, so you can see into the office from any angle without cutting the building open.",
    },
    {
      index: "02",
      title: "Characters walk a drawn map",
      body: "There is no physics engine. Each desk and room has a few hand-placed points, and a character only takes a step that has no wall or desk in the way.",
    },
    {
      index: "03",
      title: "Idle really means idle",
      body: "Status refreshes every two seconds, and only while the tab is open. Close it and nothing keeps reading your machine.",
    },
    {
      index: "04",
      title: "Chatter, on a budget",
      body: "Characters choose short lines for what they are doing, with at most two bubbles at once. C silences the room for the session; reaction images are skipped when reduced motion is requested.",
    },
  ],
}

export const footer = {
  credit:
    "Characters and animations: KayKit Adventurers 2.0 and Character Animations 1.1 (CC0) by Kay Lousberg. Potted plant: Poly Haven (CC0). Tool icons belong to their respective owners.",
  note: "Virtual Spaces — local-first by design. No telemetry, no accounts.",
}
