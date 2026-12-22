import {
  useCallback,
  useLayoutEffect,
  useRef,
  type RefObject,
} from "react"
import { useScrollOffset } from "./hero/useScrollOffset"
import type { RoleItem } from "./journeyRoles"

export type { RoleItem }

type SkyBody = "sun" | "moon"

type SkyOrbProps = {
  body: SkyBody
  className: string
  orbRef: RefObject<HTMLDivElement | null>
  opacity: number
}

type SceneStyles = {
  sceneTop: string
  sceneBottom: string
  themeVars: Record<string, string>
  sunLeft: number
  moonLeft: number
  sunTop: number
  moonTop: number
  sunOpacity: number
  moonOpacity: number
}

const ROLES: RoleItem[] = [
  {
    title: "Software Engineer",
    company: "Logistics and Technology Company*",
    range: "September 2025 - March 2026",
    highlights: [
      "Contributed to an existing public delivery booking platform with live tracking, adding business booking rules to shared dispatch, performance work, and maintenance.",
      "Built drop-off PIN verification and rider-customer bidding across React and TypeScript frontend flows and Node.js/Express services backed by MySQL and Redis.",
      "Added business account support and payment integration with payment-status webhooks, and handled a cache migration.",
      "Set up and owned observability across metrics, dashboards, logs, alerts, and application monitoring.",
      "Operated AWS cloud infrastructure and handled performance and maintenance work.",
      "Mentored a teammate on complex frontend flows.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Freelance",
    range: "January 2025 - September 2025",
    highlights: [
      "Developed and maintained web applications for clients using React, Laravel, and MySQL.",
      "Built full-stack solutions with Next.js and MongoDB, implementing responsive UI, REST APIs, and database integration.",
    ],
  },
  {
    title: "Intern to Junior Back-End Developer",
    company: "Technology Solutions Provider*",
    range: "January 2025 - September 2025",
    highlights: [
      "Developed backend services using Node.js and Express.js integrated with MySQL.",
      "Assisted in server deployment, configuration, and maintenance using cPanel.",
    ],
  },
]

const MOTION_START = 0.05
const DUSK_AT = 0.4

function lerp(start: number, end: number, t: number) {
  return Math.round(start + (end - start) * t)
}

function mixColor(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
) {
  return `rgb(${lerp(a[0], b[0], t)} ${lerp(a[1], b[1], t)} ${lerp(a[2], b[2], t)})`
}

function mixRgba(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
  alpha: number,
) {
  return `rgba(${lerp(a[0], b[0], t)}, ${lerp(a[1], b[1], t)}, ${lerp(a[2], b[2], t)}, ${alpha})`
}

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value))
}

function toPercent(start: number, end: number, t: number) {
  return start + (end - start) * t
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

function arcPercent(start: number, control: number, end: number, t: number) {
  const inverse = 1 - t
  return inverse * inverse * start + 2 * inverse * t * control + t * t * end
}

function buildSceneStyles(progress: number): SceneStyles {
  const sceneProgress = clamp((progress - MOTION_START) / (1 - MOTION_START))
  const daylightProgress = clamp(sceneProgress / DUSK_AT)
  const moonlightProgress = clamp((sceneProgress - DUSK_AT) / (1 - DUSK_AT))

  const warmTop = [255, 245, 205] as const
  const warmBottom = [238, 252, 255] as const
  const duskTop = [57, 81, 135] as const
  const duskBottom = [22, 42, 82] as const
  const nightTop = [21, 32, 63] as const
  const nightBottom = [8, 17, 36] as const

  const bgTop =
    sceneProgress <= DUSK_AT
      ? mixColor(warmTop, duskTop, sceneProgress / DUSK_AT)
      : mixColor(duskTop, nightTop, (sceneProgress - DUSK_AT) / (1 - DUSK_AT))
  const bgBottom =
    sceneProgress <= DUSK_AT
      ? mixColor(warmBottom, duskBottom, sceneProgress / DUSK_AT)
      : mixColor(
          duskBottom,
          nightBottom,
          (sceneProgress - DUSK_AT) / (1 - DUSK_AT),
        )
  const textProgress = clamp((sceneProgress - 0.36) / 0.2)
  const sunMotion = easeInOutSine(daylightProgress)
  const moonMotion = easeInOutSine(moonlightProgress)

  return {
    sceneTop: bgTop,
    sceneBottom: bgBottom,
    themeVars: {
      "--experience-kicker": mixColor(
        [22, 78, 99],
        [148, 163, 184],
        textProgress,
      ),
      "--experience-title": mixColor(
        [15, 23, 42],
        [226, 232, 240],
        textProgress,
      ),
      "--experience-role-title": mixColor(
        [15, 23, 42],
        [248, 250, 252],
        textProgress,
      ),
      "--experience-role-meta": mixColor(
        [51, 65, 85],
        [219, 234, 254],
        textProgress,
      ),
      "--experience-role-body": mixColor(
        [15, 23, 42],
        [241, 245, 249],
        textProgress,
      ),
      "--experience-role-index": mixColor(
        [180, 83, 9],
        [251, 191, 36],
        textProgress,
      ),
      "--experience-dot-bg": mixColor(
        [250, 247, 240],
        [8, 17, 36],
        textProgress,
      ),
      "--experience-card-bg": mixRgba(
        [255, 255, 255],
        [255, 255, 255],
        textProgress,
        0.12 + (1 - textProgress) * 0.68,
      ),
      "--experience-card-border": mixRgba(
        [15, 23, 42],
        [226, 232, 240],
        textProgress,
        0.08 + textProgress * 0.17,
      ),
      "--experience-title-shadow": mixRgba(
        [15, 23, 42],
        [15, 23, 42],
        textProgress,
        0.08 + textProgress * 0.37,
      ),
      "--stars-opacity": String(clamp((sceneProgress - 0.45) / 0.35)),
      "--clouds-opacity": String(
        1 - clamp((sceneProgress - 0.4) / 0.35) * 0.5,
      ),
      "--cloud-color": mixRgba(
        [148, 163, 184],
        [226, 232, 240],
        sceneProgress,
        0.28,
      ),
      "--clouds-shift": `${-6 + sceneProgress * 12}%`,
      "--rays-opacity": String(clamp(1 - sceneProgress * 1.7)),
      "--birds-opacity": String(clamp(1 - sceneProgress * 2.2)),
    },
    sunLeft: toPercent(64, 108, sunMotion),
    moonLeft: toPercent(58, 88, moonMotion),
    sunTop: arcPercent(13, 7, 18, sunMotion),
    moonTop: arcPercent(16, 8, 17, moonMotion),
    sunOpacity: 1 - moonlightProgress,
    moonOpacity: sceneProgress > DUSK_AT ? moonlightProgress : 0,
  }
}

function SkyOrb({ body, className, orbRef, opacity }: SkyOrbProps) {
  return (
    <div
      ref={orbRef}
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[24%] rounded-full"
        style={
          body === "sun"
            ? {
                background:
                  "radial-gradient(circle at 35% 35%, #fff7d6 0%, #fcd34d 38%, #f59e0b 78%, #d97706 100%)",
                boxShadow:
                  "0 0 36px rgba(251, 191, 36, 0.55), inset -8px -10px 18px rgba(180, 83, 9, 0.35)",
              }
            : {
                background:
                  "radial-gradient(circle at 30% 30%, #f8fafc 0%, #cbd5e1 48%, #64748b 88%, #334155 100%)",
                boxShadow:
                  "0 0 28px rgba(191, 219, 254, 0.35), inset -10px -10px 18px rgba(15, 23, 42, 0.55)",
              }
        }
      />
    </div>
  )
}

export default function ProfessionalExperience({
  roles = ROLES,
  kicker = "Journey",
  title = "Professional Experience",
  className = "",
  atmosphere = false,
}: {
  roles?: RoleItem[]
  kicker?: string
  title?: string
  className?: string
  atmosphere?: boolean
}) {
  const sectionPanelRef = useRef<HTMLDivElement>(null)
  const sunRef = useRef<HTMLDivElement>(null)
  const moonRef = useRef<HTMLDivElement>(null)
  const initialScene = buildSceneStyles(0)

  /*
   * GSAP's ScrollTrigger used to drive this section. It runs its update on every
   * scroll event anywhere on the page, so it kept costing a third of the main
   * thread while the visitor read the section below — a rAF-throttled rect read
   * gives the same number and nothing else.
   */
  const driveRef = useRef<(progress: number) => void>(() => {})
  const handleScroll = useCallback((offset: number, span: number) => {
    driveRef.current(span > 0 ? clamp(offset / span) : 0)
  }, [])
  const { targetRef } = useScrollOffset<HTMLElement>(handleScroll)

  useLayoutEffect(() => {
    const shell = targetRef.current
    const panel = sectionPanelRef.current
    const sun = sunRef.current
    const moon = moonRef.current

    if (!shell || !panel || !sun || !moon) {
      return
    }

    const state = { progress: 0 }
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const timeline = panel.querySelector<HTMLElement>(".journey-timeline")
    const timelineEntries = timeline
      ? Array.from(timeline.querySelectorAll<HTMLElement>(".journey-entry"))
      : []

    let lastTimeline = -1

    const updateTimeline = (progress: number) => {
      if (!timeline) return

      const value = prefersReducedMotion ? 1 : clamp(progress)
      /* Only touched when it moves: this is called on every scroll frame. */
      const key = Math.round(value * 1000) / 1000
      if (key === lastTimeline) return
      lastTimeline = key

      timeline.style.setProperty("--timeline", value.toFixed(3))

      timelineEntries.forEach((entry, index) => {
        const at = Number(entry.dataset.timelineAt)
        const threshold = Number.isFinite(at)
          ? at
          : (index + 0.15) / timelineEntries.length
        entry.classList.toggle("is-active", value >= threshold)
      })
    }

    const measureRail = () => {
      if (!timeline || timelineEntries.length === 0) return

      const first = timelineEntries[0]
      const last = timelineEntries[timelineEntries.length - 1]
      const dotTop =
        Number.parseFloat(window.getComputedStyle(first, "::before").top) || 15
      const start = first.offsetTop + dotTop + 4
      const end = last.offsetTop + dotTop + 4
      const span = Math.max(1, end - start)

      timelineEntries.forEach((entry) => {
        const center = entry.offsetTop + dotTop + 4
        entry.dataset.timelineAt = String((center - start) / span)
      })

      timeline.style.setProperty("--rail-top", `${start}px`)
      timeline.style.setProperty("--rail-height", `${Math.max(0, end - start)}px`)
      /* Fresh thresholds: let the next frame re-apply the active classes. */
      lastTimeline = -1
    }

    measureRail()
    let railObserver: ResizeObserver | null = null

    if (timeline && typeof ResizeObserver !== "undefined") {
      railObserver = new ResizeObserver(measureRail)
      railObserver.observe(timeline)
    }

    /* The orbs sit at percentages of the panel, so its size is read here and on
       resize rather than inside the scroll callback. */
    const size = { w: panel.clientWidth, h: panel.clientHeight }
    const sizeObserver = new ResizeObserver(() => {
      size.w = panel.clientWidth
      size.h = panel.clientHeight
    })
    sizeObserver.observe(panel)

    const written = {
      top: "",
      bottom: "",
      vars: new Map<string, string>(),
    }

    const placeOrb = (
      element: HTMLElement,
      left: number,
      top: number,
      opacity: number,
    ) => {
      element.style.transform = `translate(-50%, -50%) translate3d(${(left / 100) * size.w}px, ${(top / 100) * size.h}px, 0)`
      element.style.opacity = String(opacity)
    }

    const renderScene = () => {
      const scene = buildSceneStyles(state.progress)

      /*
       * The palette is two custom properties rather than a rebuilt gradient
       * string, and the orbs move on transforms: `left`/`top` on a blurred,
       * full-section layout invalidated the whole journey every scroll frame.
       * The colours are already rounded, so identical values are skipped
       * rather than re-invalidating the whole subtree.
       */
      if (written.top !== scene.sceneTop) {
        written.top = scene.sceneTop
        panel.style.setProperty("--scene-top", scene.sceneTop)
      }
      if (written.bottom !== scene.sceneBottom) {
        written.bottom = scene.sceneBottom
        panel.style.setProperty("--scene-bottom", scene.sceneBottom)
      }
      for (const [key, value] of Object.entries(scene.themeVars)) {
        if (written.vars.get(key) === value) continue
        written.vars.set(key, value)
        panel.style.setProperty(key, value)
      }

      placeOrb(sun, scene.sunLeft, scene.sunTop, scene.sunOpacity)
      placeOrb(moon, scene.moonLeft, scene.moonTop, scene.moonOpacity)
    }

    /* Positions the orbs even on the page that has no scroll choreography. */
    renderScene()

    if (atmosphere) {
      updateTimeline(0)

      let currentState = 0
      let sceneFrame = 0

      const easeInOut = (t: number) =>
        t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2

      /* Day crossfades into night over 1.6s; this is that tween. */
      const setScene = (nextState: number) => {
        if (nextState === currentState) return

        currentState = nextState
        cancelAnimationFrame(sceneFrame)

        if (prefersReducedMotion) {
          state.progress = nextState
          renderScene()
          return
        }

        const from = state.progress
        const started = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / 1600)
          state.progress = from + (nextState - from) * easeInOut(t)
          renderScene()
          if (t < 1) sceneFrame = requestAnimationFrame(tick)
        }
        sceneFrame = requestAnimationFrame(tick)
      }

      /*
       * The section scrolls like any other now, so the palette is driven by its
       * passage through the viewport: "top 45%" to "bottom 40%", the same range
       * the pinned trigger used. The rect is read here because that range is
       * viewport-relative, not section-relative.
       */
      driveRef.current = () => {
        const rect = shell.getBoundingClientRect()
        const scrollY = window.scrollY
        const start = scrollY + rect.top - window.innerHeight * 0.45
        const end = scrollY + rect.bottom - window.innerHeight * 0.4
        const progress = clamp((scrollY - start) / Math.max(1, end - start))

        updateTimeline(progress)
        setScene(progress > 0 ? 1 : 0)
      }

      return () => {
        driveRef.current = () => {}
        cancelAnimationFrame(sceneFrame)
        railObserver?.disconnect()
        sizeObserver.disconnect()
      }
    }

    driveRef.current = (progress) => {
      state.progress = progress
      renderScene()
    }

    return () => {
      driveRef.current = () => {}
      railObserver?.disconnect()
      sizeObserver.disconnect()
    }
  }, [atmosphere, targetRef])

  return (
    <section
      ref={targetRef}
      className={`professional-scroll-shell ${className}`}
    >
      <div
        className="professional-section"
        ref={sectionPanelRef}
      >
        {atmosphere && (
          <>
            <div className="professional-rays" aria-hidden="true" />
            <div className="professional-birds" aria-hidden="true">
              <svg
                viewBox="0 0 132 44"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M4 24c4-5 8-5 12 0 4-5 8-5 12 0" />
                <path d="M58 12c3-4 6-4 9 0 3-4 6-4 9 0" />
                <path d="M94 30c2.5-3.2 5.2-3.2 7.7 0 2.5-3.2 5.2-3.2 7.7 0" />
              </svg>
            </div>
            <div className="professional-stars" aria-hidden="true">
              <span className="stars-layer stars-a" />
              <span className="stars-layer stars-b" />
              <span className="stars-layer stars-c" />
              <span className="professional-shooting-star" />
            </div>
            <div className="professional-clouds" aria-hidden="true">
              <span className="cloud cloud-1" />
              <span className="cloud cloud-2" />
              <span className="cloud cloud-3" />
            </div>
          </>
        )}

        <div className="professional-sky">
          <SkyOrb
            body="sun"
            className="sky-body sky-body-shell sky-sun"
            orbRef={sunRef}
            opacity={initialScene.sunOpacity}
          />
          <SkyOrb
            body="moon"
            className="sky-body sky-body-shell sky-moon"
            orbRef={moonRef}
            opacity={initialScene.moonOpacity}
          />
        </div>

        <div className="professional-content">
          <p className="section-kicker professional-kicker">{kicker}</p>
          <h2 className="section-title professional-title">{title}</h2>

          {atmosphere ? (
            <div className="journey-list journey-timeline">
              <span className="journey-progress" aria-hidden="true">
                <span />
              </span>
              {roles.map((role) => (
                <article
                  key={`${role.title}-${role.company}`}
                  className="journey-entry"
                >
                  <div className="journey-entry-head">
                    <h3 className="professional-role-title">{role.title}</h3>
                    {role.current && (
                      <span className="professional-current">Current</span>
                    )}
                    <span className="journey-entry-date">{role.range}</span>
                  </div>
                  <p className="professional-role-meta">{role.company}</p>
                  <ul className="professional-role-list">
                    {role.highlights.map((point) => (
                      <li key={point}>- {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {roles.map((role) => (
                <article
                  key={`${role.title}-${role.company}`}
                  className="professional-role"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="professional-role-title">{role.title}</h3>
                    {role.current && (
                      <span className="professional-current">Current</span>
                    )}
                  </div>
                  <p className="professional-role-meta">
                    {role.company} <span aria-hidden="true">|</span>{" "}
                    {role.range}
                  </p>
                  <ul className="professional-role-list">
                    {role.highlights.map((point) => (
                      <li key={point}>- {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
