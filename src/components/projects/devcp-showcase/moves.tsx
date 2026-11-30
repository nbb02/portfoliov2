import { spotlight, useInView, useTicker } from "./hooks";
import { Icon } from "./icons";
import type { ReactNode } from "react";

function Move({ title, text, wide, children }: { title: string; text: string; wide?: boolean; children: (tick: number) => ReactNode }) {
  const [ref, inView] = useInView<HTMLElement>(false, 0.4);
  const tick = useTicker(450, inView);
  return (
    <article ref={ref} className={wide ? "dcp-card dcp-move wide" : "dcp-card dcp-move"} onPointerMove={spotlight}>
      <div className="dcp-demo" aria-hidden="true">{children(tick)}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

const Row = ({ icon, name, note, hot, selected }: { icon: "code" | "gem" | "send" | "term"; name: string; note: string; hot?: boolean; selected?: boolean }) => (
  <div className={selected ? "dcp-drow selected" : "dcp-drow"}><Icon name={icon} /><b>{name}</b><em className={hot ? "on" : ""}>{note}</em></div>
);

export function Moves() {
  return (
    <div className="dcp-moves">
      <Move wide title="Groups: one strip, not a sidebar"
        text="All, Projects, Work, Dev. A tab lists the items it contains, and every count is resolved against the config.">
        {(t) => {
          const i = Math.floor(t / 4) % 4;
          const tabs = [["All", 17], ["Projects", 3], ["Work", 4], ["Dev", 11]] as const;
          return (
            <>
              <div className="dcp-seg" style={{ ["--i" as string]: i }}>
                <u />{tabs.map(([n, c], j) => <span key={n} className={i === j ? "on" : ""}>{n} <i>{c}</i></span>)}
              </div>
              <div key={i} className="dcp-swap">
                {i === 2 ? <><Row icon="gem" name="Figma" note="figma.exe" /><Row icon="code" name="Aurora" note="stopped" /></>
                  : i === 3 ? <><Row icon="term" name="Windows Terminal" note="wt.exe" /><Row icon="send" name="Postman" note="Postman.exe" /></>
                  : <><Row icon="code" name="DevCP" note=":1420" hot /><Row icon="code" name="Ledger" note="stopped" /></>}
              </div>
            </>
          );
        }}
      </Move>
      <Move title="Add app: the Start Menu is the picker"
        text="Both Start Menu roots, read through IShellLink and filtered as you type. Picking one writes the config through the same validated path.">
        {(t) => {
          const step = t % 16;
          const typed = "term".slice(0, Math.max(0, step - 2));
          const all = [["gem", "Figma", "figma.exe"], ["send", "Postman", "Postman.exe"], ["term", "Windows Terminal", "wt.exe"]] as const;
          const rows = all.filter(([, n]) => n.toLowerCase().includes(typed));
          return (
            <>
              <div className="dcp-field"><Icon name="search" /><span>{typed || "Type a name"}<i /></span><em>{typed.length > 1 ? "1 found" : "40 found"}</em></div>
              {rows.map(([icon, name, exe]) => <Row key={name} icon={icon} name={name} note={exe} selected={step > 9 && icon === "term"} />)}
            </>
          );
        }}
      </Move>
      <Move title="Detected: a server you did not start still shows up"
        text="A listening process whose folder matches appears as detected. The + button adds it to the config and reads the command from package.json.">
        {(t) => {
          const added = t % 16 > 7;
          return (
            <>
              <div className="dcp-drow tall"><Icon name="pin" /><b>landing <em className="on">:3000</em></b><em key={String(added)} className="dcp-pop">{added ? "added" : "detected"}</em>
                <span className="dcp-plus"><Icon name={added ? "check" : "plus"} /></span></div>
              <code className={added ? "show" : ""}>command read from package.json</code>
            </>
          );
        }}
      </Move>
      <Move wide title="Start and stop: stop means the whole tree"
        text="Start claims the port and opens the log drawer. Stop closes a job handle with KILL_ON_JOB_CLOSE, so npm's children cannot outlive it.">
        {(t) => {
          const step = t % 18;
          const stopped = step > 12;
          const lines = ["VITE v8.0 ready in 412 ms", "Local: http://localhost:5173/", "hmr update /src/App.tsx"];
          return (
            <>
              <div className="dcp-loghead"><b>Aurora</b><em className={stopped ? "" : "on"}>{stopped ? "stopped" : ":5173"}</em><span className={step === 12 ? "press" : ""}>{stopped ? "start" : "stop"}</span></div>
              <div className="dcp-log">
                {lines.map((l, i) => step > 1 + i * 3 && <code key={l}><i>18:42:1{i === 2 ? 2 : 1}</i> {l}</code>)}
                {stopped && <code className="end">process tree closed</code>}
              </div>
            </>
          );
        }}
      </Move>
    </div>
  );
}
