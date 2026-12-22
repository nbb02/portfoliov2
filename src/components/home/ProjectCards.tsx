import { Link } from "react-router-dom"
import {
  FiArrowUpRight,
  FiAward,
  FiBox,
  FiHeart,
  FiShoppingBag,
  FiTrendingUp,
} from "react-icons/fi"
import TagPill from "./TagPill"
import ProjectPreview from "./ProjectPreview"
import {
  CommerceArt,
  LogisticsArt,
  PortalArt,
  RecyclingArt,
} from "./ProjectArt"

const GRID_PATTERN = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
}

const DOT_PATTERN = {
  backgroundImage:
    "radial-gradient(circle, rgba(255,255,255,0.28) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
}

function Arrow() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
      <FiArrowUpRight size={16} aria-hidden="true" />
    </span>
  )
}

export function ClientPortalCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/client-portal"
      className={`group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-6 text-white shadow-xl spotlight-card ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={GRID_PATTERN}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.18)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <PortalArt className="absolute bottom-24 right-1 h-40 w-[56%] text-teal-300/35" />
      <div className="absolute right-6 top-6 hidden gap-2 lg:flex">
        {["tenant", "policy", "audit"].map((label) => (
          <span
            key={label}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-400"
          >
            {label}
          </span>
        ))}
      </div>

      <div className="relative">
        <p className="text-xs font-semibold text-teal-300">
          Enterprise platform · May–Dec 2026
        </p>
        <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Client Portal Platform
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          A multi-tenant operations portal covering CRM, project delivery, and
          modular add-ons.
        </p>
      </div>

      <div className="relative mt-6">
        <div className="flex flex-wrap gap-1.5">
          {["Multiple clients", "Authorization", "Add-on modules"].map(
            (tag) => (
              <TagPill key={tag} tag={tag} dark />
            ),
          )}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-semibold">View project</span>
          <Arrow />
        </div>
      </div>
    </Link>
  )
}

export function LoadBalancerCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/load-balancer-monitoring"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="loadBalancer" opacityClass="opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11161D]/85 via-[#11161D]/45 to-[#11161D]/90" />
      <div className="relative">
        <p className="text-[10px] font-semibold text-teal-300">
          Local infrastructure lab · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          Load Balancer + Observability
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          NGINX load balancing with Prometheus, Grafana, and Loki wired into one
          local lab.
        </p>
      </div>
      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["Local lab", "Monitoring", "Docker"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function ViTechCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/vitech"
      className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="vitech" opacityClass="opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11161D]/85 via-[#11161D]/45 to-[#11161D]/90" />
      <div className="relative">
        <p className="text-[10px] font-semibold text-teal-300">
          Capstone project · 2024
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          ViTech Analytics
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          Population dashboards, multi-dimensional filters, configurable form
          inputs, and role-based access.
        </p>
      </div>
      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["Capstone", "Roles & permissions", "Dashboards"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function LogisticsCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/logistics"
      className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0F2F2B] p-5 text-white spotlight-card spotlight-card--logistics ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={DOT_PATTERN}
        aria-hidden="true"
      />
      <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-[10px] text-teal-200">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
        live dispatch
      </div>
      <LogisticsArt className="absolute bottom-20 right-0 h-32 w-[58%] text-teal-200/40" />
      <div className="relative max-w-2xl">
        <p className="text-[10px] font-semibold text-teal-300">
          Public delivery booking · 2025–2026
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
          Logistics &amp; Realtime Booking
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Live tracking, shared dispatch, and business booking rules.
        </p>
      </div>
      <div className="relative mt-6 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["Realtime", "WebSockets", "AWS"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function EcommerceCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-300 bg-white/60 p-5 ${className}`}
    >
      <CommerceArt className="absolute bottom-16 right-1 h-28 w-[56%] text-teal-700/20" />
      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <FiShoppingBag size={18} aria-hidden="true" />
        </div>
        <p className="mt-4 text-[10px] font-semibold text-slate-500">
          Full-stack · 2025
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          E-Commerce &amp; Management
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Commerce and management platforms with payments, inventory, and admin
          workflows.
        </p>
      </div>
      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {["E-commerce", "Payments", "Admin"].map((tag) => (
          <TagPill key={tag} tag={tag} />
        ))}
      </div>
    </div>
  )
}

export function FinanceCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/finance"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="finance" opacityClass="opacity-30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={GRID_PATTERN}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-teal-300">
          <FiTrendingUp size={18} aria-hidden="true" />
        </div>
        <p className="mt-4 text-[10px] font-semibold text-slate-400">
          Personal finance · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          Finance PWA
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          Accounts, transactions, budgets, bills, investments, and AI-assisted
          analysis in one installable app.
        </p>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["PWA", "Next.js", "AI", "Security"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function HuntXPCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/huntxp"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="huntxp" opacityClass="opacity-30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={GRID_PATTERN}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-amber-300">
          <FiAward size={18} aria-hidden="true" />
        </div>
        <p className="mt-4 text-[10px] font-semibold text-slate-400">
          Job-hunting platform · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          HuntXP
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          A gamified application pipeline with XP, a leaderboard, resume
          parsing, and AI coaching that runs locally in the browser.
        </p>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["AI in the browser", "WebLLM", "Points & levels"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function VirtualSpacesCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/virtual-office"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="virtualSpaces" opacityClass="opacity-30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={GRID_PATTERN}
        aria-hidden="true"
      />
      <div className="absolute right-4 top-4 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
        v0.1.0
      </div>

      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-teal-300">
          <FiBox size={18} aria-hidden="true" />
        </div>
        <p className="mt-4 text-[10px] font-semibold text-slate-400">
          3D workspace · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          Virtual Spaces
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          A local 3D office where agents claim desks, tools show live status,
          and contextual chatter brings the scene to life.
        </p>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["3D", "React Three Fiber", "Rust", "Tauri"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function PrintSetCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/printset"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="printset" opacityClass="opacity-30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={GRID_PATTERN}
        aria-hidden="true"
      />

      <div className="relative">
        <img
          src="/assets/projects/printset/icon.webp"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 rounded-xl"
        />
        <p className="mt-4 text-[10px] font-semibold text-slate-400">
          Print layout tool · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          PrintSet
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          Print-ready layouts at real paper sizes, with exact inch positions
          and automatic document perspective correction.
        </p>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["Desktop + web", "Document straightening", "Exact-size PDF"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function StackMapCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/stackmap"
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <ProjectPreview id="stackmap" opacityClass="opacity-35" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={GRID_PATTERN}
        aria-hidden="true"
      />
      <div className="relative">
        <p className="text-[10px] font-semibold text-teal-300">
          Local-first infrastructure map · 2026
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          StackMap
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          Explore project, cloud, and credential relationships, then keep a
          local rotation history.
        </p>
      </div>
      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["ELK layouts", "PNG + SVG", "MCP editing"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function RecyclingPlatformCard({
  className = "",
}: {
  className?: string
}) {
  return (
    <Link
      to="/projects/recycling-platform"
      className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-5 text-white spotlight-card ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={DOT_PATTERN}
        aria-hidden="true"
      />
      <RecyclingArt className="absolute bottom-16 right-2 h-32 w-[50%] text-teal-300/40" />

      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-teal-300">
          <FiHeart size={18} aria-hidden="true" />
        </div>
        <p className="mt-4 text-[10px] font-semibold text-slate-400">
          Social &amp; blockchain · 2024–2025
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
          Recycling Platform
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          A community recycling platform with verified collections, points,
          tiers, partner rewards, and a blockchain-backed ledger.
        </p>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["Social", "Blockchain", "Community"].map((tag) => (
            <TagPill key={tag} tag={tag} dark />
          ))}
        </div>
        <Arrow />
      </div>
    </Link>
  )
}

export function DevCPCard({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/projects/devcp"
      className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#11161D] p-6 text-white shadow-xl spotlight-card ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={GRID_PATTERN}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.14)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <img
              src="/assets/projects/devcp/icon.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl"
            />
            <p className="text-[10px] font-semibold text-sky-300">
              Windows desktop app · 2026
            </p>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            DevCP
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            A 34 px island at the top of Windows: live CPU, RAM, disk and GPU,
            every project and app you have running, what is playing and what
            just pinged. One window instead of Task Manager, a terminal and a
            folder window.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["Tauri", "Rust", "Local-first", "2.69 MB installer"].map(
              (tag) => (
                <TagPill key={tag} tag={tag} dark />
              ),
            )}
          </div>
        </div>

        <div className="relative hidden shrink-0 lg:block">
          <span
            className="pointer-events-none absolute -inset-4 rounded-[26px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <img
            src="/assets/projects/devcp/peek.png"
            alt=""
            width={720}
            height={312}
            loading="lazy"
            decoding="async"
            className="relative w-[320px] rounded-xl border border-white/10 shadow-2xl"
          />
        </div>
      </div>

      <div className="relative mt-6 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">View project</span>
        <Arrow />
      </div>
    </Link>
  )
}
