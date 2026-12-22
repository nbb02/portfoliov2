import { useEffect, useRef } from "react"
import {
  FiCpu,
  FiDatabase,
  FiGrid,
  FiLayout,
  FiMonitor,
  FiMove,
  FiPrinter,
  FiRefreshCw,
} from "react-icons/fi"
import { Link, useSearchParams } from "react-router-dom"
import ProjectOverview, { type ProjectBrief } from "./ProjectOverview"
import ProjectShowcase, { type ShowcaseTab } from "./ProjectShowcase"
import PrintSetShowcase from "./printset-showcase"

const SHOWCASE: ShowcaseTab[] = [
  {
    id: "editor",
    label: "Editor",
    kicker: "01 · The canvas",
    headline: "Four ways to fill a sheet.",
    body: "Every page owns its layout mode, so one document can mix a slot sheet, a photo grid and a hand-placed collage without turning into three tools.",
    bullets: [
      "Single photo with contain, cover, fit-width, fit-height or stretch.",
      "Slot templates, including an ID preset that keeps 3.5 in width and derives height from the photo.",
      "Equal-cell grids that paginate as photos fill up, with a fit rule per cell.",
      "Free boxes with guides, magnet snapping and equal-gap spacing readouts.",
    ],
    caption:
      "Letter · 0.50 in margins · four cells at 3.55 × 4.80 in. Screen guides never reach print.",
    images: [
      {
        src: "/assets/projects/printset/editor-grid.webp",
        alt: "PrintSet editing a four-photo grid on Letter paper with rulers, margins and spacing guides visible",
        width: 2880,
        height: 1800,
      },
    ],
  },
  {
    id: "precision",
    label: "Precision",
    kicker: "02 · Inch control",
    headline: "Place it, then nudge it by a sixteenth.",
    body: "Positions are stored in inches, so zoom, window size and device pixel ratio cannot change the sheet. Dragging is assisted; the final number is still yours.",
    bullets: [
      "Arrow keys nudge by 1/16 in; Shift moves a quarter inch.",
      "Magnet snap takes over when an edge or centre lines up, with the gap measured while you move.",
      "Crop on the canvas or in a precise modal, then rotate a quarter turn without re-deriving the crop.",
      "Effective DPI warns below 200 without blocking the layout.",
    ],
    caption:
      "Guides, snap lines and spacing pills are one screen-only SVG overlay, separate from document data.",
    images: [
      {
        src: "/assets/projects/printset/collage.webp",
        alt: "A hand-placed PrintSet collage with guide lines and inch spacing readouts on the canvas",
        width: 2880,
        height: 1800,
      },
    ],
  },
  {
    id: "outputs",
    label: "Outputs",
    kicker: "03 · On paper",
    headline: "The sheet is the deliverable.",
    body: "The same document renders to the screen, the print stylesheet and a PDF. Each output reads the same placed boxes, drawn at the paper's own size.",
    bullets: [
      "Slot sheets for ID fronts and backs, badges and cut-to-size cards.",
      "Grids for contact sheets, photo sets and catalogues.",
      "Freeform pages for collages, labels and anything irregular.",
      "Exact-size PDF export, composed at up to 300 dpi with a 4096 px long-edge cap.",
    ],
    caption:
      "ID sheet, four-up grid and hand-placed collage, each drawn at real paper sizes with cut guides only where asked.",
    images: [
      {
        src: "/assets/projects/printset/sheet-id.webp",
        alt: "Two ID-sized cards laid out on a sheet with cut guides",
        width: 1080,
        height: 1394,
        label: "ID",
      },
      {
        src: "/assets/projects/printset/sheet-grid.webp",
        alt: "Four photos arranged in an equal grid on a sheet",
        width: 1080,
        height: 1394,
        label: "Grid",
      },
      {
        src: "/assets/projects/printset/sheet-collage.webp",
        alt: "Hand-placed photo boxes forming a collage on a sheet",
        width: 1080,
        height: 1394,
        label: "Collage",
      },
    ],
  },
  {
    id: "straightening",
    label: "Straightening",
    kicker: "04 · Document correction",
    headline: "Square the page before it hits the sheet.",
    body: "Auto-straighten finds a document's four corners in a photo. Adjust the detected outline by hand, then perspective-correct it into a new image in the layout.",
    bullets: [
      "Detects a document quadrilateral from image edges.",
      "Drag any corner to correct the outline before applying.",
      "Re-detect or cancel without changing the original placement.",
      "Perspective warp creates a straightened PNG that replaces the placed image.",
    ],
    caption:
      "Synthetic sample document. The four handles mark the detected page corners before correction.",
    images: [
      {
        src: "/assets/projects/printset/document-straightening.webp",
        alt: "PrintSet crop modal outlining a synthetic sample document with four draggable perspective-correction corners",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "ai",
    label: "AI bridge",
    kicker: "05 · Optional",
    headline: "The agent edits. You stay in charge.",
    body: "Switch on AI in the header and an MCP client can build or adjust the open layout while you watch. The app keeps the document; the model never works on a hidden copy.",
    bullets: [
      "The bridge runs over loopback, one window at a time.",
      "AI edits go through the same store as the toolbar, so undo works on them.",
      "Tools cover paper, margins, pages, grids, slots, placement, crop, rotation, fit and PDF export.",
      "Off by default: no edits until the header says AI live.",
    ],
    caption:
      "The MCP server is launched by your client from the repository; the packaged app does not include it.",
    images: [
      {
        src: "/assets/projects/printset/ai-live.webp",
        alt: "PrintSet with the AI live indicator in the header and a photo grid on the canvas",
        width: 2880,
        height: 1800,
      },
    ],
  },
]

const BRIEF: ProjectBrief = {
  what: {
    title: "The last step before the printer.",
    points: [
      "Layouts: single photo, slot templates, paginated grids, and free boxes.",
      "Precision: positions in inches, inline crop, document straightening, and five fit rules.",
      "Output: exact-size PDF plus a 1:1 print stylesheet.",
    ],
  },
  how: {
    title: "One document, every output.",
    points: [
      "Positions are stored in inches, so zoom and device pixel ratio cannot change the sheet.",
      "Screen, print, and PDF read the same placed boxes, so the output matches the editor.",
      "Detect and adjust document corners before perspective straightening; rotation, crop, fit, and pan use a stable order, so edits do not drift.",
    ],
  },
}

const FEATURES = [
  {
    title: "Four layout modes",
    text: "Single photo, slot templates, paginated grids, and hand-placed free boxes; each page owns its layout mode.",
    icon: FiLayout,
  },
  {
    title: "Slots & paper",
    text: "Named slot templates and saved custom paper sizes, including an ID preset that derives height from the photo.",
    icon: FiGrid,
  },
  {
    title: "Precision & crop",
    text: "Positions in inches, eight-handle crop, quarter-turn rotation, five fit rules, magnet snap, and 1/16 in key nudges.",
    icon: FiMove,
  },
  {
    title: "Undo & bundles",
    text: "Undo/redo, multiple autosaved layouts, and a portable .printset bundle that moves documents and photos between machines.",
    icon: FiRefreshCw,
  },
  {
    title: "Exact output",
    text: "Exact-size PDF export at up to 300 dpi with a 4096 px long-edge cap, plus a 1:1 print stylesheet.",
    icon: FiPrinter,
  },
  {
    title: "Optional AI bridge",
    text: "Local MCP edits go through the same store as the toolbar, so agent changes are undoable and off by default.",
    icon: FiCpu,
  },
] as const

const NOTES = [
  {
    label: "Geometry",
    text: "Every placed box stores x, y, width, and height in inches and feeds screen, print, and pdf-lib from one PlacedItem[]; transform order is rotation → crop → fit → pan.",
    icon: FiMove,
  },
  {
    label: "Engine",
    text: "Layout maths lives in a React-free TypeScript library covered by 123 tests; photos decode with EXIF orientation and dedupe in IndexedDB by content hash.",
    icon: FiDatabase,
  },
  {
    label: "Desktop",
    text: "The same static bundle ships as a standalone Windows .exe.",
    icon: FiMonitor,
  },
] as const

const VIEWS = [
  { id: "overview", label: "Overview", to: "/projects/printset" },
  {
    id: "showcase",
    label: "Full showcase",
    to: "/projects/printset?view=showcase",
  },
] as const

function PrintSetTabs({ view }: { view: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 pb-4">
      <nav
        aria-label="PrintSet views"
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
        PrintSet 0.1 · 2026
      </p>
    </div>
  )
}

export default function PrintSet() {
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
      kicker="Print layout tool · 2026"
      title="PrintSet"
      intro="Image print layouts at real paper sizes. Crop and perspective-straighten document photos, arrange images at exact inch positions, then print or export a PDF that measures what it says. One codebase ships as a Windows desktop app and a static web build."
      iconNode={
        <img
          src="/assets/projects/printset/icon.webp"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 rounded-[10px]"
        />
      }
      stack={[
        "React",
        "TypeScript",
        "Node SEA",
        "Zustand",
        "pdf-lib",
        "Vite",
        "Tailwind",
        "IndexedDB",
        "MCP",
      ]}
      tags={[
        "Desktop + web",
        "Local-first",
        "Exact-size PDF",
        "Document straightening",
        "MCP bridge",
      ]}
      links={[
        { label: "Source on GitHub", href: "https://github.com/nbb02/PrintSet" },
      ]}
      meta={[
        { label: "Role", value: "Personal project" },
        { label: "Timeline", value: "2026" },
        { label: "Status", value: "v0.1.0 · Windows + web" },
      ]}
      afterHero={
        <div ref={tabsRef} className="scroll-mt-24">
          <PrintSetTabs view={view} />
        </div>
      }
      brief={isShowcase ? undefined : BRIEF}
      features={isShowcase ? undefined : FEATURES}
      preview={{
        src: "/assets/projects/printset/editor-grid.webp",
        alt: "PrintSet editor with a four-photo grid on Letter paper",
        width: 2880,
        height: 1800,
      }}
      showcase={
        isShowcase ? undefined : (
          <ProjectShowcase
            title="Inside the app"
            intro="A short tour of the editor, document straightening, precision controls, print outputs, and the optional AI bridge."
            tabs={SHOWCASE}
            moreHref="/projects/printset?view=showcase"
            moreLabel="Open the full showcase"
          />
        )
      }
      notes={isShowcase ? undefined : NOTES}
      nextHref="/projects/client-portal"
      nextLabel="Next: Client Portal Platform"
    >
      {isShowcase && <PrintSetShowcase />}
    </ProjectOverview>
  )
}
