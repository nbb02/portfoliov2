import type { Metrics } from "./hooks";
import { Icon, type IconName } from "./icons";

const last = (a: number[]) => a[a.length - 1];
const level = (v: number) => (v >= 88 ? "crit" : v >= 70 ? "warm" : "");

function Spark({ values }: { values: number[] }) {
  const lo = Math.min(...values) - 3;
  const hi = Math.max(...values) + 3;
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${22 - ((v - lo) / (hi - lo)) * 20}`);
  return (
    <svg className="dcp-spark" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points.join(" ")} />
    </svg>
  );
}

function System({ m }: { m: Metrics }) {
  const tiles: [string, IconName, number[]][] = [["CPU", "cpu", m.cpu], ["RAM", "ram", m.ram], ["DISK", "disk", m.disk], ["GPU", "gpu", m.gpu]];
  return (
    <div className="dcp-tiles">
      {tiles.map(([label, icon, values]) => (
        <div key={label} className={`dcp-tile ${level(last(values))}`}>
          <span className="dcp-t-label"><Icon name={icon} />{label}</span>
          <b>{last(values)}<i>%</i></b>
          <Spark values={values} />
        </div>
      ))}
    </div>
  );
}

const ZONES = [
  { name: "UTC", offset: "", h: 14, m: 32, night: false },
  { name: "Manila", offset: "+8", h: 22, m: 32, night: true },
  { name: "Amsterdam", offset: "+1", h: 15, m: 32, night: false },
];

const clock = (h: number, m: number, hour12: boolean) => {
  const minutes = String(m).padStart(2, "0");
  if (!hour12) return `${String(h).padStart(2, "0")}:${minutes}`;
  return `${((h + 11) % 12) + 1}:${minutes} ${h < 12 ? "AM" : "PM"}`;
};

function Clock({ hour12 }: { hour12: boolean }) {
  return (
    <div className="dcp-row3">
      {ZONES.map((zone) => (
        <div key={zone.name} className="dcp-tile dcp-zone">
          <span className="dcp-t-label"><i className={zone.night ? "dcp-sun night" : "dcp-sun"} />{zone.name} {zone.offset}</span>
          <b>{clock(zone.h, zone.m, hour12)}</b>
        </div>
      ))}
    </div>
  );
}

function Alarms() {
  return (
    <div className="dcp-tile dcp-split">
      <div>
        <span className="dcp-t-label">NEXT ALARM</span>
        <b className="dcp-big">06:30</b>
        <small>Wake · in 7h 12m</small>
      </div>
      <ul>
        <li><b>07:00</b><span>Gym</span><em>Daily</em></li>
        <li><b>09:15</b><span>Standup</span><em>MTWTF</em></li>
        <li><em className="dcp-chip">+1 more</em></li>
      </ul>
    </div>
  );
}

function Disk() {
  const rows = [["Tauri target", "3.1 GB", 65], ["Docker vhdx", "1.2 GB", 25], ["npm cache", "412 MB", 8], ["Temp", "96 MB", 2]] as const;
  return (
    <div className="dcp-tile dcp-split">
      <div>
        <span className="dcp-t-label">RECLAIMABLE</span>
        <b className="dcp-big">4.8<i> GB</i></b>
        <small>C: 118 GB free</small>
      </div>
      <ul className="dcp-bars">
        {rows.map(([name, size, pct]) => (
          <li key={name}><span>{name}</span><em>{size}</em><i><u style={{ width: `${pct}%` }} /></i></li>
        ))}
      </ul>
    </div>
  );
}

function Inbox() {
  const rows = [
    ["C", "Calendar · Standup", "Starts in 10 minutes", "09:50"],
    ["D", "Docker Desktop · Container stopped", "api-dev exited with code 0", "09:41"],
    ["G", "GitHub · Review requested", "aurora #128 · config validation", "09:12"],
    ["M", "Mail · Invoice paid", "Receipt for November", "08:58"],
  ];
  return (
    <ul className="dcp-inbox">
      {rows.map(([icon, meta, line, at]) => (
        <li key={icon}><i>{icon}</i><p><small>{meta}</small><span>{line}</span></p><em>{at}</em></li>
      ))}
    </ul>
  );
}

function Media({ tick }: { tick: number }) {
  const seconds = 182 + (tick % 800);
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <div className="dcp-media">
      <span className="dcp-art"><i /><i /><i /><i /></span>
      <p><b>Deep Focus · Ambient Session</b><small>Night Archive</small></p>
      <span className="dcp-transport"><Icon name="prev" /><Icon name="pause" /><Icon name="next" /></span>
      <span className="dcp-seek"><em>{time}</em><i><u style={{ width: `${(seconds / 1028) * 100}%` }} /></i><em>17:08</em></span>
    </div>
  );
}

export function Widget({ index, metrics, tick, hour12 = false }: { index: number; metrics: Metrics; tick: number; hour12?: boolean }) {
  switch (index) {
    case 1: return <Clock hour12={hour12} />;
    case 2: return <Alarms />;
    case 3: return <Disk />;
    case 4: return <Inbox />;
    case 5: return <Media tick={tick} />;
    default: return <System m={metrics} />;
  }
}
