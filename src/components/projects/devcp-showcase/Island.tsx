import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { ACCENTS, BG_MODES, SIZES, THEMES, UI_SCALES, WIDGETS, type BgMode, type DockEdge, type IslandState, type ThemeId } from "./data";
import { useMetrics, useTicker } from "./hooks";
import { Icon, type IconName } from "./icons";
import { Widget } from "./widgets";

export type Look = {
  theme: ThemeId;
  accent: string | null;
  blur: number;
  tint: number;
  pill: number;
  follow: boolean;
  bg: BgMode;
  scale: number;
  hour12: boolean;
};

type Props = {
  state: IslandState;
  onState: (s: IslandState) => void;
  look: Look;
  onLook: (patch: Partial<Look>, at?: { x: number; y: number }) => void;
  dock?: DockEdge;
  searchRef?: RefObject<HTMLInputElement | null>;
};

const PROJECTS = [
  { name: "Aurora", path: "~\\Dev\\aurora", port: 5173, groups: ["Work", "Dev"] },
  { name: "Ledger", path: "~\\Dev\\ledger", port: 4000, groups: ["Work", "Dev"] },
  { name: "DevCP", path: "~\\Dev\\DevCP", port: 1420, groups: ["Dev"] },
];
const APPS: { name: string; icon: IconName; on: boolean; groups: string[] }[] = [
  { name: "Docker Desktop", icon: "cube", on: false, groups: ["Dev"] },
  { name: "Postman", icon: "send", on: false, groups: ["Dev"] },
  { name: "Figma", icon: "gem", on: false, groups: ["Work"] },
  { name: "Windows Terminal", icon: "term", on: true, groups: ["Dev"] },
  { name: "Visual Studio Code", icon: "code", on: false, groups: ["Dev"] },
  { name: "Brave", icon: "ext", on: true, groups: ["Work"] },
];
const TABS = ["All", "Projects", "Work", "Dev"];

export function Island({ state, onState, look, onLook, dock = "top", searchRef }: Props) {
  const metrics = useMetrics();
  const tick = useTicker(1000);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("All");
  const [running, setRunning] = useState<string[]>(["DevCP"]);
  const [apps, setApps] = useState<string[]>(APPS.filter((a) => a.on).map((a) => a.name));

  const [w, h] = state === "pill" && (dock === "left" || dock === "right") ? [34, 250] : SIZES[state];
  const size = state === "settings" ? "full" : state;
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const matches = (name: string) => name.toLowerCase().includes(query.trim().toLowerCase());
  const projects = PROJECTS.filter((p) => matches(p.name) && (tab === "All" || tab === "Projects" || p.groups.includes(tab)));
  const tiles = APPS.filter((a) => matches(a.name) && tab !== "Projects" && (tab === "All" || a.groups.includes(tab)));
  // A native listener, so the wheel pages the widgets without also scrolling the document.
  const bandRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef(page);
  useEffect(() => {
    pageRef.current = page;
  }, [page]);
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    let last = 0;
    const wheel = (e: WheelEvent) => {
      const next = pageRef.current + Math.sign(e.deltaY);
      // At either end, and on the scrolling inbox, let the event through.
      if (next < 0 || next >= WIDGETS.length || (e.target as Element).closest(".dcp-inbox")) return;
      e.preventDefault();
      if (e.timeStamp - last < 280) return;
      last = e.timeStamp;
      setPage(next);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);

  const stat = (icon: IconName, v: number) => (
    <span className={v >= 88 ? "dcp-metric crit" : "dcp-metric"}><Icon name={icon} /><b>{v}</b><i>%</i></span>
  );

  return (
    <div
      className="dcp-island"
      data-state={state}
      data-dock={dock}
      data-t={look.theme}
      style={{
        width: w, height: h,
        "--tint": `${state === "pill" ? look.pill : look.tint}%`,
        "--blur": `${look.blur}px`,
        ...(look.accent ? { "--accent": look.accent } : null),
      } as CSSProperties}
    >
      <div className="dcp-mesh" data-bg={look.bg} aria-hidden="true" />

      <div className="dcp-layer pill" data-on={size === "pill"} inert={size !== "pill"}>
        <button type="button" className="dcp-pill" aria-label="Open the peek panel" title="Click to open the panel" onClick={() => onState("peek")}>
          {stat("cpu", metrics.cpu[23])}{stat("ram", metrics.ram[23])}{stat("disk", metrics.disk[23])}{stat("gpu", metrics.gpu[23])}
          <span className="dcp-bell"><Icon name="bell" /><b>3</b></span>
        </button>
      </div>

      <div className="dcp-layer peek" data-on={size === "peek"} inert={size !== "peek"}>
        <header>
          <b>DevCP</b><small>{running.length} running</small><span className="dcp-grow" />
          <button type="button" aria-label="Collapse to pill" onClick={() => onState("pill")}><Icon name="collapse" /></button>
          <button type="button" aria-label="Open full panel" onClick={() => onState("full")}><Icon name="expand" /></button>
        </header>
        <div className="dcp-band" ref={bandRef}>
          <div className="dcp-page" key={page}><Widget index={page} metrics={metrics} tick={tick} hour12={look.hour12} /></div>
          <div className="dcp-rail">
            {WIDGETS.map((wg, i) => (
              <button type="button" key={wg.name} aria-label={wg.name} aria-current={i === page} onClick={() => setPage(i)} />
            ))}
          </div>
        </div>
        <footer>{WIDGETS[page].action}</footer>
      </div>

      <div className="dcp-layer full" data-on={size === "full"} inert={size !== "full"}>
        <div className="dcp-search">
          <label>
            <Icon name="search" />
            <input ref={searchRef} value={query} placeholder="Jump to project or app" aria-label="Jump to project or app"
              onChange={(e) => { setQuery(e.target.value); if (state === "settings") onState("full"); }} />
            <kbd>Ctrl K</kbd>
          </label>
          <button type="button" aria-label="Settings" aria-pressed={state === "settings"} onClick={() => onState(state === "settings" ? "full" : "settings")}><Icon name="gear" /></button>
          <button type="button" aria-label="Back to the overview" onClick={() => onState("peek")}><Icon name="grid" /></button>
          <button type="button" aria-label="Collapse to pill" onClick={() => onState("pill")}><Icon name="collapse" /></button>
        </div>

        {state === "settings" ? (
          <div className="dcp-settings" key="settings">
            <section>
              <h5>THEME<em>{THEMES.find((t) => t.id === look.theme)?.name}</em></h5>
              <div className="dcp-setting"><span>Follow Windows</span>
                <span className="dcp-segsmall" role="group" aria-label="Follow Windows theme">
                  <button type="button" aria-pressed={look.follow} onClick={() => onLook({ follow: true })}>On</button>
                  <button type="button" aria-pressed={!look.follow} onClick={() => onLook({ follow: false })}>Off</button>
                </span>
              </div>
              <div className="dcp-themes">
                {THEMES.map((t) => (
                  <button type="button" key={t.id} aria-pressed={look.theme === t.id}
                    onClick={(e) => onLook({ theme: t.id, accent: null, follow: false }, { x: e.clientX, y: e.clientY })}>
                    <i data-t={t.id} /><span><b>{t.name}</b><small>{t.mode}</small></span>
                  </button>
                ))}
              </div>
              <div className="dcp-accents"><span>Accent</span>
                <button type="button" className="dcp-default" aria-label="Theme default accent" title="Theme default"
                  aria-pressed={look.accent === null} onClick={() => onLook({ accent: null })} />
                {ACCENTS.map((c) => (
                  <button type="button" key={c} style={{ background: c }} aria-label={`Accent ${c}`} aria-pressed={look.accent === c}
                    onClick={(e) => onLook({ accent: c }, { x: e.clientX, y: e.clientY })} />
                ))}
              </div>
            </section>
            <section>
              <h5>GLASS &amp; BACKGROUND</h5>
              <div className="dcp-setting"><span>Background</span>
                <span className="dcp-segsmall" role="group" aria-label="Background">
                  {BG_MODES.map(([mode, label]) => (
                    <button type="button" key={mode} aria-pressed={look.bg === mode} onClick={() => onLook({ bg: mode })}>{label}</button>
                  ))}
                </span>
              </div>
              {([["Blur", "blur", 0, 28, "px"], ["Tint", "tint", 30, 100, "%"], ["Pill", "pill", 30, 100, "%"]] as const).map(([label, key, min, max, unit]) => (
                <label className="dcp-slider" key={key}>
                  <span>{label}</span>
                  <input type="range" min={min} max={max} value={look[key]} onChange={(e) => onLook({ [key]: Number(e.target.value) })} />
                  <em>{look[key]}{unit}</em>
                </label>
              ))}
              <div className="dcp-setting"><span>UI scale</span>
                <span className="dcp-segsmall" role="group" aria-label="UI scale">
                  {UI_SCALES.map((s) => (
                    <button type="button" key={s} aria-pressed={look.scale === s} onClick={() => onLook({ scale: s })}>{Math.round(s * 100)}%</button>
                  ))}
                </span>
              </div>
            </section>
            <section>
              <h5>WINDOW &amp; ALERTS</h5>
              <div className="dcp-setting"><span>Anchor</span><em>top-center</em></div>
              <div className="dcp-setting"><span>Clock</span>
                <span className="dcp-segsmall" role="group" aria-label="Clock format">
                  <button type="button" aria-pressed={!look.hour12} onClick={() => onLook({ hour12: false })}>24h</button>
                  <button type="button" aria-pressed={look.hour12} onClick={() => onLook({ hour12: true })}>12h</button>
                </span>
              </div>
              <div className="dcp-setting"><span>Thresholds</span><em>70% / 88%</em></div>
            </section>
            <button type="button" className="dcp-done" onClick={() => onState("full")}><Icon name="check" />Done</button>
          </div>
        ) : (
          <div className="dcp-list" key={tab}>
            <div className="dcp-tabs">
              {TABS.map((t) => <button type="button" key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}
            </div>
            {projects.length > 0 && <h5>PROJECTS<em>{running.length} running</em></h5>}
            {projects.map((p) => {
              const on = running.includes(p.name);
              return (
                <div className="dcp-project" key={p.name}>
                  <i><Icon name="code" /></i>
                  <p><b>{p.name}<em className={on ? "on" : ""}>{on ? `:${p.port}` : "stopped"}</em></b><small>{p.path}</small></p>
                  <button type="button" aria-label={`${on ? "Stop" : "Start"} ${p.name}`} onClick={() => setRunning((r) => toggle(r, p.name))}>
                    <Icon name={on ? "pause" : "play"} />
                  </button>
                </div>
              );
            })}
            {matches("landing") && tab === "All" && (
              <>
                <h5>ALSO RUNNING<em>1</em></h5>
                <div className="dcp-project">
                  <i><Icon name="pin" /></i>
                  <p><b>landing<em className="on">:3000</em><em>detected</em></b><small>~\Dev\landing</small></p>
                </div>
              </>
            )}
            {tiles.length > 0 && <h5>APPS<em className="dcp-addapp">+ Add app</em></h5>}
            <div className="dcp-apps">
              {tiles.map((a) => (
                <button type="button" key={a.name} aria-pressed={apps.includes(a.name)} onClick={() => setApps((l) => toggle(l, a.name))}>
                  <i><Icon name={a.icon} /></i><span>{a.name}</span><u />
                </button>
              ))}
            </div>
            {!projects.length && !tiles.length && <p className="dcp-empty">Nothing matches “{query}”. Clear the field to see everything.</p>}
          </div>
        )}
        <div className="dcp-statusbar">
          <span>CPU <b>{metrics.cpu[23]}%</b></span><span>RAM <b>{metrics.ram[23]}%</b></span>
          <span>DISK <b>{metrics.disk[23]}%</b></span><span>GPU <b>{metrics.gpu[23]}%</b></span>
        </div>
      </div>
    </div>
  );
}
