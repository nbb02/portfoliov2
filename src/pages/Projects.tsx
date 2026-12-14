import { useEffect, useId, useRef, useState } from "react"
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"
import HomeNav from "../components/home/HomeNav"
import { PROJECT_NAV, PROJECT_NAV_GROUPS } from "../components/projects/projectNav"

export default function Projects() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#11161D] antialiased">
      <HomeNav showExperience={false} />

      <main className="mx-auto max-w-[1240px] px-5 pb-16 pt-8 sm:px-8">
        <ProjectNavBar key={pathname} pathname={pathname} />

        <div className="pt-8">
          <Outlet />
        </div>
      </main>

      <footer className="mx-auto max-w-[1240px] border-t border-slate-300 px-5 py-6 text-xs text-slate-500 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>Nathaniel B. Berres · Software Developer</p>
          <NavLink
            to="/"
            className="font-semibold text-slate-600 transition-colors hover:text-slate-950"
          >
            Back to home
          </NavLink>
        </div>
      </footer>
    </div>
  )
}

function ProjectNavBar({ pathname }: { pathname: string }) {
  const navigate = useNavigate()
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const [filter, setFilter] = useState("")
  const switcherId = useId()
  const navRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const filterRef = useRef<HTMLInputElement>(null)
  const activeIndex = Math.max(
    0,
    PROJECT_NAV.findIndex((item) => item.to === pathname),
  )
  const activeProject = PROJECT_NAV[activeIndex]
  const query = filter.trim().toLowerCase()

  useEffect(() => {
    if (!switcherOpen) return
    filterRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.preventDefault()
      setSwitcherOpen(false)
      triggerRef.current?.focus()
    }
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setSwitcherOpen(false)
      }
    }

    document.addEventListener("keydown", closeOnEscape)
    document.addEventListener("pointerdown", closeOnOutsidePointer)
    return () => {
      document.removeEventListener("keydown", closeOnEscape)
      document.removeEventListener("pointerdown", closeOnOutsidePointer)
    }
  }, [switcherOpen])

  return (
    <nav
      ref={navRef}
      aria-label="Project navigation"
      className="border-b border-slate-300 pb-4"
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Link
            to="/projects"
            className="shrink-0 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
          >
            Projects
          </Link>
          <span aria-hidden="true" className="shrink-0 text-slate-400">
            /
          </span>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={switcherOpen}
            aria-haspopup="dialog"
            aria-controls={switcherId}
            onClick={() => setSwitcherOpen((open) => !open)}
            className="flex min-h-11 min-w-0 max-w-full items-center gap-1.5 rounded-full bg-[#11161D] px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            <span className="truncate">{activeProject.label}</span>
            <span aria-hidden="true" className="shrink-0 text-slate-300">
              {switcherOpen ? "▴" : "▾"}
            </span>
          </button>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() =>
              navigate(
                PROJECT_NAV[
                  (activeIndex - 1 + PROJECT_NAV.length) % PROJECT_NAV.length
                ].to,
              )
            }
            className="min-h-11 whitespace-nowrap rounded-full border border-slate-300 bg-white/60 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white sm:px-3"
          >
            ← Prev
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() =>
              navigate(PROJECT_NAV[(activeIndex + 1) % PROJECT_NAV.length].to)
            }
            className="min-h-11 whitespace-nowrap rounded-full border border-slate-300 bg-white/60 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white sm:px-3"
          >
            Next →
          </button>
        </div>
      </div>

      <div
        id={switcherId}
        role="dialog"
        aria-label="Choose a project"
        hidden={!switcherOpen}
        className="mt-4 space-y-3 rounded-2xl border border-slate-300 bg-white/90 p-4 shadow-lg"
      >
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <NavLink
              to="/projects"
              end
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
              Overview — Visual index of all 11 projects →
            </NavLink>
            <input
              ref={filterRef}
              type="search"
              aria-label="Filter projects by name or tag"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Filter projects..."
              className="w-full rounded-full border border-slate-300 bg-[#F4F0E8]/60 px-3 py-1.5 text-sm text-[#11161D] placeholder:text-slate-400 focus:border-teal-700 sm:w-56"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROJECT_NAV_GROUPS.map((group) => {
              const items = PROJECT_NAV.filter(
                (item) =>
                  item.group === group &&
                  (!query ||
                    item.label.toLowerCase().includes(query) ||
                    item.tag?.toLowerCase().includes(query)),
              )

              if (items.length === 0) return null

              return (
                <div key={group} className="space-y-1">
                  <h2 className="px-2 text-sm font-semibold text-teal-700">
                    {group} ({group === "Production Systems" ? 5 : 6})
                  </h2>
                  <ul className="space-y-0.5">
                    {items.map(({ to, label, tag, icon: Icon }) => (
                      <li key={to}>
                        <NavLink
                          to={to}
                          className={({ isActive }) =>
                            `flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                              isActive
                                ? "bg-[#11161D] font-semibold text-white"
                                : "text-slate-700 hover:bg-[#F4F0E8]"
                            }`
                          }
                        >
                          {Icon && (
                            <Icon
                              aria-hidden="true"
                              size={16}
                              className="shrink-0 text-slate-400"
                            />
                          )}
                          <span className="min-w-0 flex-1 truncate">
                            {label}
                          </span>
                          <span className="shrink-0 text-right text-xs text-slate-400">
                            {tag}
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
            {!PROJECT_NAV.some(
              (item) =>
                item.group !== "Index" &&
                (!query ||
                  item.label.toLowerCase().includes(query) ||
                  item.tag?.toLowerCase().includes(query)),
            ) && (
              <p className="col-span-full py-6 text-center text-sm text-slate-500">
                No projects match “{filter}”.
              </p>
            )}
          </div>
      </div>
    </nav>
  )
}
