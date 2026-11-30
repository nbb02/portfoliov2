import { useEffect, useRef } from "react"
import { FiActivity, FiCpu, FiLayers } from "react-icons/fi"
import { Link, useSearchParams } from "react-router-dom"
import ProjectOverview, { type ProjectBrief } from "./ProjectOverview"
import ProjectShowcase, { type ShowcaseTab } from "./ProjectShowcase"
import { DevCPShowcase } from "./devcp-showcase/DevCPShowcase"

const SHOWCASE: ShowcaseTab[] = [
  {
    id: "pill",
    label: "The pill",
    kicker: "01 · At rest",
    headline: "34 px is the whole idle surface.",
    body: "The closed strip sits flush with the top edge, with radii only on the bottom corners, so it reads as part of the screen rather than a window. Four numbers update once a second and the bell carries the unread count.",
    bullets: [
      "CPU, RAM, disk and GPU read once a second out of Rust.",
      "Colour follows the level, so 88% RAM is red.",
      "Ctrl + Alt + Space toggles it from anywhere; a second launch focuses the first instead of stacking a copy.",
    ],
    caption:
      "Pill at 250 × 34, drawn at 2×. The readings are sample data.",
    images: [
      {
        src: "/assets/projects/devcp/pill.png",
        alt: "The closed DevCP pill with CPU, RAM, disk and GPU readings and an unread badge",
        width: 500,
        height: 68,
      },
    ],
  },
  {
    id: "peek",
    label: "The peek",
    kicker: "02 · One click",
    headline: "Four tiles, six widgets, one size.",
    body: "The peek never grows. The rail on the right pages through the clock, alarms, disk, inbox and media, and each page keeps its own action in the footer.",
    bullets: [
      "A sparkline holds the last 24 readings for each of the four tiles.",
      "The disk page shows what the build folders are holding; nothing is deleted until you confirm.",
      "Notifications come from the Windows store, read-only, and media control needs no extension.",
    ],
    caption:
      "Peek at 360 × 156 with the system page open. The window stays this size on every widget.",
    images: [
      {
        src: "/assets/projects/devcp/peek.png",
        alt: "The DevCP peek with the system widget: four metric tiles with sparklines and the widget rail",
        width: 720,
        height: 312,
      },
    ],
  },
  {
    id: "full",
    label: "Full panel",
    kicker: "03 · Everything running",
    headline: "Projects, apps, and the port each one claimed.",
    body: "One field filters projects and apps together. A project row shows the port read from the listening socket, an app tile's dot means its image is running, and a dev server nobody registered still appears as detected.",
    bullets: [
      "Grouped tabs: All, Projects, Work and Dev, with counts resolved against the config.",
      "Stop closes the whole job tree, so npm's children cannot outlive the parent.",
      "Add app is a Start Menu picker read through IShellLink, written through the same validated path.",
    ],
    caption:
      "Full panel at 420 × 540. Aurora and Ledger stand in for real projects; the paths are sample data.",
    images: [
      {
        src: "/assets/projects/devcp/panel.png",
        alt: "The DevCP full panel with a search field, three sample projects, a detected server and six app tiles",
        width: 840,
        height: 1080,
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    kicker: "04 · One token set",
    headline: "The whole look repaints from here.",
    body: "Theme and accent are data, so one semantic token set covers the pill, the peek, the full panel and this sheet. Pick a theme and the page around it repaints with the same tokens.",
    bullets: [
      "Six presets with Follow Windows above them, plus an accent override.",
      "Background mode, blur from 0 to 28 px, tint and pill opacity in the same panel.",
      "Whole-panel scale at 1, 1.1 or 1.25, and a 12/24h clock that reaches the world-clock widget.",
    ],
    caption:
      "Settings at 420 × 580. The theme, accent, glass and scale controls change the live composition in the full showcase.",
    images: [
      {
        src: "/assets/projects/devcp/settings.png",
        alt: "DevCP settings with theme presets, the accent row, and the glass, tint and scale controls",
        width: 840,
        height: 1160,
      },
    ],
  },
]

const BRIEF: ProjectBrief = {
  what: {
    title: "The panel you keep open.",
    points: [
      "States: a 34 px pill, a 360 × 156 peek and the full panel — one window that morphs, not three.",
      "Widgets: system, clock, alarms, disk, inbox and media share a fixed 78 px band and a dot rail.",
      "Actions: start and stop projects, add apps, read notifications and control media.",
    ],
  },
  how: {
    title: "Rust reads, React draws.",
    points: [
      "Every OS read and write lives in Rust behind Tauri 2 commands; the UI renders what comes back.",
      "The config is validated in Rust before it renders, so a bad entry is dropped and reported by key.",
      "WebView2 is shared with Windows 11 and never bundled, which is most of why the installer is 2.69 MB.",
    ],
  },
}

const NOTES = [
  {
    label: "Core",
    text: "Rust owns the process table, job objects, IShellLink and the notification store.",
    icon: FiCpu,
  },
  {
    label: "Surface",
    text: "One React tree; three layers stay mounted and cross-fade while the window owns the size.",
    icon: FiLayers,
  },
  {
    label: "Rest cost",
    text: "0.1% of 12 cores with the pill closed, about 1.6% with a panel open. Measured.",
    icon: FiActivity,
  },
] as const

const VIEWS = [
  { id: "overview", label: "Overview", to: "/projects/devcp" },
  {
    id: "showcase",
    label: "Full showcase",
    to: "/projects/devcp?view=showcase",
  },
] as const

function DevCPTabs({ view }: { view: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 pb-4">
      <nav
        aria-label="DevCP views"
        className="flex gap-1 rounded-full border border-slate-300 bg-white/50 p-1"
      >
        {VIEWS.map((item) => {
          const active = item.id === view

          return (
            <Link
              key={item.id}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#11161D] text-white shadow-sm"
                  : "text-slate-600 hover:bg-white/70 hover:text-slate-950"
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
        DevCP · 2026
      </p>
    </div>
  )
}

export default function DevCP() {
  const [searchParams] = useSearchParams()
  const view = searchParams.get("view") === "showcase" ? "showcase" : "overview"
  const isShowcase = view === "showcase"
  const tabsRef = useRef<HTMLDivElement>(null)
  const previousView = useRef(view)

  useEffect(() => {
    if (previousView.current === view) return
    previousView.current = view

    const tabs = tabsRef.current
    if (!tabs) return

    const rect = tabs.getBoundingClientRect()
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      tabs.scrollIntoView({ block: "start" })
    }
  }, [view])

  return (
    <ProjectOverview
      kicker="Windows control panel · 2026"
      title="DevCP"
      intro="A control panel that lives at the top of Windows. Collapsed it is a 34 px pill with live CPU, RAM, disk and GPU; one click opens four tiles and six widgets, and the full panel lists the projects and apps running on the machine. Tauri 2 and Rust own every OS read, and the installer is 2.69 MB."
      iconNode={
        <img
          src="/assets/projects/devcp/icon.svg"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 rounded-[10px]"
        />
      }
      stack={[
        "Tauri",
        "Rust",
        "React",
        "TypeScript",
        "Vite",
        "WebView2",
      ]}
      tags={[
        "Desktop app",
        "Windows 11",
        "Local-first",
        "Rust + React",
      ]}
      meta={[
        { label: "Role", value: "Design, frontend, Rust — solo" },
        { label: "Timeline", value: "2026" },
        { label: "Status", value: "0.1 · current-user NSIS, Windows 11" },
      ]}
      afterHero={
        <div ref={tabsRef} className="scroll-mt-24">
          <DevCPTabs view={view} />
        </div>
      }
      brief={isShowcase ? undefined : BRIEF}
      preview={{
        src: "/assets/projects/devcp/peek.png",
        alt: "The DevCP peek with four metric tiles and sparklines",
        width: 720,
        height: 312,
      }}
      showcase={
        isShowcase ? undefined : (
          <ProjectShowcase
            title="Inside the app"
            intro="A short tour of the four states, the widgets, the panel that owns the projects, and the settings that repaint all of it."
            tabs={SHOWCASE}
            moreHref="/projects/devcp?view=showcase"
            moreLabel="Open the full showcase"
          />
        )
      }
      notes={isShowcase ? undefined : NOTES}
      nextHref="/projects/printset"
      nextLabel="Next: PrintSet"
    >
      {isShowcase && (
        <div className="overflow-hidden rounded-3xl border border-slate-300/70 shadow-[0_40px_100px_-45px_rgba(15,23,42,0.5)]">
          <DevCPShowcase />
        </div>
      )}
    </ProjectOverview>
  )
}
