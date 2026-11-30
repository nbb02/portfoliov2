import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { HOOD, DOCK_EDGES, SIZES, SPECS, STACK, STATS, THEMES, TOUR, WIDGETS, type DockEdge, type IslandState } from "./data";
import { reducedMotion, spotlight, useFit, useInView, useMetrics, useScrollVars, useTicker } from "./hooks";
import { Icon } from "./icons";
import { Island, type Look } from "./Island";
import { Moves } from "./moves";
import { Widget } from "./widgets";
import settingsShot from "./assets/state-settings.png";
import peekShot from "./assets/state-peek.png";
import pillShot from "./assets/state-pill.png";
import fullShot from "./assets/state-full.png";
import "./showcase.css";

type LookFn = (patch: Partial<Look>, at?: { x: number; y: number }) => void;

/** Repaints with a circle that grows from the click, where the browser supports it. */
function useLook() {
  const [look, setLook] = useState<Look>({
    theme: "obsidian", accent: null, blur: 16, tint: 72, pill: 92,
    follow: true, bg: "mesh", scale: 1, hour12: false,
  });
  const [systemDark, setSystemDark] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const update = useCallback<LookFn>((patch, at) => {
    const apply = () => setLook((l) => ({ ...l, ...patch }));
    if (!at || !document.startViewTransition || reducedMotion()) return apply();
    const root = document.documentElement;
    root.style.setProperty("--dcp-x", `${at.x}px`);
    root.style.setProperty("--dcp-y", `${at.y}px`);
    root.classList.add("dcp-repaint");
    document.startViewTransition(() => flushSync(apply)).finished.finally(() => root.classList.remove("dcp-repaint"));
  }, []);
  const theme = look.follow ? (systemDark ? "obsidian" : "paper") : look.theme;
  return [theme === look.theme ? look : { ...look, theme }, update] as const;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.15);
  return <div ref={ref} className={`dcp-reveal ${seen ? "seen" : ""} ${className}`}>{children}</div>;
}

function Head({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <Reveal className="dcp-head">
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
    </Reveal>
  );
}

function ThemeDots({ look, onLook }: { look: Look; onLook: LookFn }) {
  return (
    <div className="dcp-themedots" role="group" aria-label="Theme">
      {THEMES.map((t) => (
        <button type="button" key={t.id} data-t={t.id} title={t.name} aria-label={`${t.name} theme`} aria-pressed={look.theme === t.id}
          onClick={(e) => onLook({ theme: t.id, accent: null, follow: false }, { x: e.clientX, y: e.clientY })} />
      ))}
    </div>
  );
}

function Hero({ look, onLook }: { look: Look; onLook: LookFn }) {
  const [state, setState] = useState<IslandState>("pill");
  const searchRef = useRef<HTMLInputElement>(null);
  const [viewRef, inView] = useInView<HTMLDivElement>(false, 0.3);
  const [fitRef, scale] = useFit<HTMLDivElement>(440, 590);

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.altKey && e.code === "Space") {
        e.preventDefault();
        setState((s) => (s === "pill" ? "full" : "pill"));
      } else if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setState("full");
        requestAnimationFrame(() => searchRef.current?.focus());
      } else if (e.key === "Escape") setState("pill");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView]);

  const headline = "A control panel that lives in the notch.".split(" ");

  return (
    <header className="dcp-hero">
      <div className="dcp-wrap">
        <p className="dcp-kicker">Windows 11 · Tauri 2 · Rust · React 19</p>
        <h1 aria-label={headline.join(" ")}>
          {headline.map((word, i) => (
            <span key={i} aria-hidden="true"><span style={{ animationDelay: `${i * 70}ms` }}>{word}</span>{" "}</span>
          ))}
        </h1>
        <p className="dcp-brief">
          A 34 px strip at the top of Windows with live CPU, RAM, disk and GPU, every project and app you have running,
          what is playing, what just pinged and what your disk can give back.
          <span>One window instead of Task Manager, a terminal and a folder window.</span>
        </p>
        <div className="dcp-actions">
          <button type="button" className="dcp-cta" onClick={() => setState(state === "pill" ? "full" : "pill")}>
            {state === "pill" ? "Open the panel" : "Close the panel"}
          </button>
          <span className="dcp-keys">or press <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Space</kbd></span>
          <ThemeDots look={look} onLook={onLook} />
        </div>
      </div>
      <div className="dcp-wrap">
        <div className="dcp-screen" ref={viewRef}>
          <div className="dcp-fit" ref={fitRef}>
            <div style={{ transform: `scale(${scale})` }}>
              <Island state={state} onState={setState} look={look} onLook={onLook} searchRef={searchRef} />
            </div>
          </div>
          {state === "pill" && (
            <div className="dcp-invite">
              <Icon name="cursor" />
              <span>Click the strip to open</span>
              <span className="dcp-invite-keys"><kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Space</kbd></span>
            </div>
          )}
          <p className="dcp-readout" aria-live="polite">
            <b>{state[0].toUpperCase() + state.slice(1)}</b> {SIZES[state].join(" × ")}
            {state !== "pill" && <span>Esc to close</span>}
          </p>
        </div>
      </div>
    </header>
  );
}

function Stat({ value, decimals, unit, label }: (typeof STATS)[number]) {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.6);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!seen || reducedMotion()) return;
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setShown(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); setShown(value); };
  }, [seen, value]);
  return (
    <div ref={ref}>
      <dt>{shown.toFixed(decimals)}<i>{unit}</i></dt>
      <dd>{label}</dd>
    </div>
  );
}

function Tour({ look, onLook }: { look: Look; onLook: LookFn }) {
  const [state, setState] = useState<IslandState>("pill");
  const steps = useRef<(HTMLElement | null)[]>([]);
  const [fitRef, scale] = useFit<HTMLDivElement>(440, 590);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setState((e.target as HTMLElement).dataset.step as IslandState);
      }),
      // On narrow screens the stage covers the top half, so the trigger line sits lower.
      { rootMargin: window.innerWidth < 860 ? "-75% 0px -24% 0px" : "-50% 0px -49% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-states">
      <Head id="dcp-states" title="Three states and the settings" lead="Scroll and the panel morphs between them, with the same 260 ms ease-out the app uses." />
      <div className="dcp-tour">
        <div className="dcp-stage">
          <div className="dcp-screen">
            <div className="dcp-fit" ref={fitRef}>
              <div style={{ transform: `scale(${scale})` }}>
                <Island state={state} onState={setState} look={look} onLook={onLook} />
              </div>
            </div>
          </div>
        </div>
        <div>
          {TOUR.map((s, i) => (
            <article key={s.state} data-step={s.state} data-on={state === s.state} ref={(el) => { steps.current[i] = el; }}>
              <small>{s.size}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Widgets({ look }: { look: Look }) {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.4);
  const metrics = useMetrics();
  const tick = useTicker(1000, inView);
  const auto = inView && !paused && !reducedMotion();
  const [fitRef, scale] = useFit<HTMLDivElement>(360, 104, 2.4);

  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setPage((p) => (p + 1) % WIDGETS.length), 4500);
    return () => window.clearTimeout(id);
  }, [auto, page]);

  const w = WIDGETS[page];
  return (
    <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-widgets">
      <Head id="dcp-widgets" title="Six answers, one 78 px band" lead="The peek never grows. Each page swaps into the same space and keeps its own action in the footer." />
      <div ref={ref} className="dcp-card dcp-showwidgets" onPointerMove={spotlight}
        onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className="dcp-wtabs" role="group" aria-label="Widget">
          {WIDGETS.map((item, i) => (
            <button type="button" key={item.name} aria-pressed={i === page} onClick={() => setPage(i)}>
              <Icon name={item.icon} />{item.name}
              {i === page && auto && <u />}
            </button>
          ))}
        </div>
        <div className="dcp-zoom" ref={fitRef}>
          <div className="dcp-mini" data-t={look.theme} style={{ transform: `scale(${scale})`, ...(look.accent ? { ["--accent" as string]: look.accent } : null) }}>
            <div className="dcp-page" key={page}><Widget index={page} metrics={metrics} tick={tick} hour12={look.hour12} /></div>
          </div>
        </div>
        <div className="dcp-wtext dcp-swap" key={page}>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
        </div>
      </div>
    </section>
  );
}

const DOCK_TITLES: Record<DockEdge, string> = {
  top: "The top edge, where it lives by default",
  bottom: "The bottom edge, on the taskbar's top",
  left: "The left edge, standing on end",
  right: "The right edge, standing on end",
};

function DockDemo({ look }: { look: Look }) {
  const [edge, setEdge] = useState<DockEdge>("top");
  const [state, setState] = useState<IslandState>("pill");
  const onLook = useCallback(() => undefined, []);
  // The card is 320 px tall, so it previews the strip and the peek only; the full
  // panel would be clipped. Expand stays hidden in CSS and is clamped here.
  const onState = (next: IslandState) => setState(next === "full" || next === "settings" ? "peek" : next);
  const pick = (next: DockEdge) => {
    setEdge(next);
    setState("pill");
  };
  return (
    <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-dock">
      <Head id="dcp-dock" title="One strip, four edges" lead="Drag the strip near an edge and the magnet claims it; release re-docks the window. On the sides it stands on end, with the readings still upright." />
      <div className="dcp-card dcp-dock">
        <div className="dcp-wtabs" role="group" aria-label="Dock edge">
          {DOCK_EDGES.map((value) => (
            <button type="button" key={value} aria-pressed={edge === value} onClick={() => pick(value)}>
              {value[0].toUpperCase() + value.slice(1)}
            </button>
          ))}
        </div>
        <div className="dcp-dockdesk" data-dock={edge}>
          <div className="dcp-dockpos" data-dock={edge}>
            <Island state={state} onState={onState} look={look} onLook={onLook} dock={edge} />
          </div>
        </div>
        <div className="dcp-wtext dcp-swap" key={edge}>
          <h3>{DOCK_TITLES[edge]}</h3>
          <p>
            Click the strip to open the peek from that edge. The flush side loses its hairline and the
            radii move to the free corners. The bottom dock sits on the taskbar's top edge, and the
            window is skipTaskbar, so the tray is the way in and out.
          </p>
        </div>
      </div>
    </section>
  );
}

const SHOTS = [
  { src: fullShot, w: 420, h: 540, name: "Full panel", alt: "The full panel with a search field, three sample projects, a detected server and six app tiles." },
  { src: settingsShot, w: 420, h: 580, name: "Settings", alt: "Settings with theme presets, the accent row, and the glass, tint and scale controls." },
  { src: peekShot, w: 360, h: 156, name: "Peek", alt: "The peek panel with four metric tiles, sparklines and the widget rail." },
  { src: pillShot, w: 250, h: 34, name: "Closed pill", alt: "The closed pill with CPU, RAM, disk and GPU readings and an unread badge." },
];

function Captures() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const tilt = (e: PointerEvent<HTMLElement>) => {
    spotlight(e);
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
  };
  const flat = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-captures">
      <Head id="dcp-captures" title="Captures at 2×" lead="Select one to see it large. Icon artwork is an authored stand-in for the real executables." />
      <div className="dcp-gallery">
        {SHOTS.map((s, i) => (
          <button type="button" key={s.name} className="dcp-card dcp-shot" onPointerMove={tilt} onPointerLeave={flat}
            onClick={() => { setOpen(i); dialog.current?.showModal(); }}>
            <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" />
            <span>{s.name}<em>{s.w} × {s.h}</em></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="dcp-lightbox" aria-label={SHOTS[open].name} onClick={() => dialog.current?.close()}>
        <img src={SHOTS[open].src} width={SHOTS[open].w} height={SHOTS[open].h} alt={SHOTS[open].alt} />
        <button type="button"><Icon name="x" />Close</button>
      </dialog>
    </section>
  );
}

function Stack() {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.5);
  return (
    <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-stack">
      <Head id="dcp-stack" title="Why Tauri, in numbers" lead="The win is the installer, a runtime Windows already owns, and Rust sitting directly on the OS calls this app needs." />
      <div className="dcp-stack">
        <ol>
          {STACK.map((s) => (
            <li key={s.layer} className="dcp-card" onPointerMove={spotlight}><h3>{s.layer}</h3><p>{s.text}</p></li>
          ))}
        </ol>
        <div ref={ref} className={seen ? "dcp-card dcp-size seen" : "dcp-card dcp-size"}>
          <h3>Installer size</h3>
          <div><span>DevCP, NSIS x64</span><b>2.69 MB</b><i><u style={{ width: "2.4%" }} /></i></div>
          <div><span>Electron, same React app (estimate)</span><b>≈110 MB</b><i><u className="dim" style={{ width: "100%" }} /></i></div>
          <p>The Electron figure is an estimate for the same bundle shipped with Chromium and Node, not a build of this app. WebView2 is Chromium too, so memory lands in roughly the same place.</p>
        </div>
      </div>
    </section>
  );
}

export function DevCPShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const [look, onLook] = useLook();
  useScrollVars(root);

  return (
    <div ref={root} className="dcp" data-t={look.theme} style={look.accent ? { ["--accent" as string]: look.accent } : undefined}>
      <div className="dcp-progress" aria-hidden="true" />
      <div className="dcp-aurora" aria-hidden="true"><i /><i /><i /></div>

      <Hero look={look} onLook={onLook} />

      <dl className="dcp-wrap dcp-stats">{STATS.map((s) => <Stat key={s.unit} {...s} />)}</dl>

      <Tour look={look} onLook={onLook} />
      <Widgets look={look} />
      <DockDemo look={look} />

      <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-moves">
        <Head id="dcp-moves" title="Four moves, no second window" lead="The panel stays small because each everyday job is one gesture: group, add, promote, stop." />
        <Moves />
      </section>

      <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-hood">
        <Head id="dcp-hood" title="Small surface, real work behind it" lead="The parts that took the most thought are the ones the panel never explains." />
        <div className="dcp-hood">
          {HOOD.map((c) => (
            <article key={c.title} className="dcp-card" onPointerMove={spotlight}><h3>{c.title}</h3><p>{c.text}</p></article>
          ))}
        </div>
      </section>

      <Captures />
      <Stack />

      <section className="dcp-wrap dcp-sec" aria-labelledby="dcp-spec">
        <Head id="dcp-spec" title="The parts that decide how it feels" lead="Measured on the current build, Windows 11 at 125% DPI." />
        <dl className="dcp-specs">
          {SPECS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="dcp-note">
          The live compositions and captures use sample data. Aurora, Ledger and DevCP stand in for real projects, the
          notifications and the track are invented, and the metrics are illustrative. The installer and idle figures are
          the ones recorded for the current build.
        </p>
      </section>
    </div>
  );
}
