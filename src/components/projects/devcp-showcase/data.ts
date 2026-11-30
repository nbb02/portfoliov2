import type { IconName } from "./icons";

export const THEMES = [
  { id: "obsidian", name: "Obsidian", mode: "Dark" },
  { id: "paper", name: "Paper", mode: "Light" },
  { id: "nord", name: "Nord", mode: "Dark" },
  { id: "mocha", name: "Mocha", mode: "Dark" },
  { id: "sand", name: "Sand", mode: "Light" },
  { id: "oled", name: "OLED", mode: "Dark" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

export const ACCENTS = ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24", "#fb7185"];

export const BG_MODES = [["solid", "None"], ["mesh", "Default"], ["custom", "Uploaded"]] as const;
export type BgMode = (typeof BG_MODES)[number][0];

export const UI_SCALES = [1, 1.1, 1.25] as const;

export const DOCK_EDGES = ["top", "bottom", "left", "right"] as const;
export type DockEdge = (typeof DOCK_EDGES)[number];

export type IslandState = "pill" | "peek" | "full" | "settings";

export const SIZES: Record<IslandState, [number, number]> = {
  pill: [250, 34],
  peek: [360, 156],
  full: [420, 540],
  settings: [420, 580],
};

export const STATS = [
  { value: 2.69, decimals: 2, unit: "MB", label: "NSIS installer, x64. No bundled browser, no Node." },
  { value: 0.1, decimals: 1, unit: "%", label: "Idle CPU of 12 cores with the pill closed (process tree)." },
  { value: 34, decimals: 0, unit: "px", label: "Closed height at 250 px wide. That is the whole idle surface." },
  { value: 260, decimals: 0, unit: "ms", label: "Ease-out morph on the window rect, with no overshoot." },
];

export const TOUR: { state: IslandState; title: string; size: string; text: string; points: string[] }[] = [
  {
    state: "pill", title: "The product at rest", size: "250 × 34",
    text: "Four numbers, one second apart. It sits flush with the top edge with radii only on the bottom corners, so it reads as part of the screen.",
    points: ["CPU, RAM, disk and GPU", "Unread count on the bell"],
  },
  {
    state: "peek", title: "Four tiles, six widgets", size: "360 × 156",
    text: "RAM turns red at 88%. The rail on the right pages through the clock, alarms, disk, inbox and media without the window growing.",
    points: ["A sparkline holds the last 24 readings", "Each page keeps its own footer action"],
  },
  {
    state: "full", title: "One list, one field, one place to act", size: "420 × 540",
    text: "Projects with the port they claimed, the dev server nobody registered, and app tiles whose dot means the image is running.",
    points: ["One field filters projects and apps together", "The port is read from the listening socket", "Add app is a Start Menu picker"],
  },
  {
    state: "settings", title: "The whole look, in one panel", size: "420 × 580",
    text: "Pick a theme or accent here and this page repaints with it. Theme and accent are data, so one token set covers every surface.",
    points: ["Six presets, with Follow Windows above them", "One accent override for controls and icon buttons", "Blur, tint and pill opacity in the same panel"],
  },
];

export const WIDGETS: { name: string; icon: IconName; title: string; text: string; action: string }[] = [
  { name: "System", icon: "cpu", title: "The four numbers that started it", action: "Open Task Manager",
    text: "CPU, RAM, disk and GPU once a second out of Rust, with a sparkline that holds the last 24 readings. Colour follows the level, so 88% RAM is red." },
  { name: "World clock", icon: "clock", title: "Three zones, no timezone maths", action: "Edit zones",
    text: "The local time is already in the taskbar, so this shows the far ends of the day. A day delta sits in the label row and the dot is orange while it is daytime there." },
  { name: "Alarms", icon: "bell", title: "The next alarm, without the Clock app", action: "Open Clock",
    text: "Read from the Windows alarm store. The next one takes the hero column, the two after it stay compact, and the Clock app is one click away." },
  { name: "Disk", icon: "disk", title: "What the build folders are holding", action: "Review and clean",
    text: "Tauri targets, the Docker vhdx, the npm cache and your temp folder, scanned in Rust. Nothing is deleted until you open the sheet and confirm." },
  { name: "Notifications", icon: "info", title: "The toasts you would have missed", action: "Open notifications",
    text: "The Windows notification store, read-only, newest first. Two rows fit, the third peeks under the edge and the list scrolls." },
  { name: "Media", icon: "volume", title: "Pause the video without changing window", action: "System volume",
    text: "Whichever app publishes a Windows media session: art, title, transport and a seek rail, with system volume in the footer. No extension and no debug port." },
];

export const HOOD = [
  { title: "One gesture from anywhere", text: "Ctrl + Alt + Space toggles the panel over whatever has focus. A second launch focuses the first instead of stacking a copy." },
  { title: "Six widgets in one band", text: "System, clock, alarms, disk, inbox and media share a 78 px band and a dot rail. The window never changes size." },
  { title: "The config is checked, not trusted", text: "Every entry is validated in Rust before it renders. A bad one is dropped and reported in a red CONFIG block with its key." },
  { title: "Other apps' toasts, read-only", text: "The Windows notification store is read through its own API and never written to. The pill carries the unread count." },
  { title: "Media control with no extension", text: "Transport, seek and system volume come from the Windows media session and WASAPI. An app with no session does not appear." },
  { title: "The surface stays cheap", text: "One React tree, three layers kept mounted and cross-faded. The pill costs about 0.1% of 12 cores; about 1.6% with a panel open is the measured trade." },
];

export const STACK = [
  { layer: "UI", text: "React 19 + TypeScript on Vite 8. One tree; three layers stay mounted and cross-fade while the window owns the size." },
  { layer: "Bridge", text: "Tauri 2 commands and events. Typed calls, no IPC framework, no bundled Node runtime." },
  { layer: "Core", text: "Rust 1.100. Metrics, job objects, the TCP table, IShellLink, DWM. Every OS read and write lives here." },
  { layer: "Runtime", text: "WebView2, shared with Windows 11. Never bundled, which is most of why the installer is 2.69 MB." },
];

export const SPECS: [string, string][] = [
  ["Surface", "Tauri 2 + React 19 + TypeScript, WebView2. Rust owns every OS read and write."],
  ["Installer", "2.69 MB NSIS, current-user, no elevation; autostart on release builds."],
  ["Rest cost", "0.1% of 12 cores closed; ~1.6% with a panel open. Measured, not promised."],
  ["Widgets", "Six in a fixed 78 px band: system, clock, alarms, disk, inbox, media. The dot rail and the wheel page them."],
  ["Dock", "Any screen edge, with a magnet zone. Radii only on the free corners."],
  ["Radius", "17 px pill, 14 px panels, 12 px cards."],
  ["Themes", "Six presets (plus system) and an accent override from one token set. Whole-panel scale at 1, 1.1 or 1.25."],
  ["Glass", "An in-shell layer (mesh or an image), blur off to 28 px, tint 30–100%. No DWM acrylic, so there is no focus step."],
  ["Motion", "260 ms ease-out on the window rect, no overshoot; content is clipped, never scaled. A 5 px drag threshold separates a click from a drag."],
  ["Input", "Ctrl + Alt + Space from anywhere, the tray icon, or a click."],
  ["Type", "Segoe UI Variable, tabular numbers: 9.5 / 10.5 / 11.5 / 12.5 / 18 / 24 px."],
];
