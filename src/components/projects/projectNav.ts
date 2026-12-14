import {
  FiActivity,
  FiAward,
  FiCpu,
  FiGrid,
  FiLayers,
  FiMap,
  FiPrinter,
  FiRefreshCw,
  FiTerminal,
  FiTrendingUp,
  FiTruck,
} from "react-icons/fi"
import type { IconType } from "react-icons"

type ProjectNavGroup = "Index" | "Production Systems" | "Side Builds"

type ProjectNavItem = {
  to: string
  label: string
  group: ProjectNavGroup
  tag?: string
  end?: boolean
  icon?: IconType
}

export const PROJECT_NAV: ProjectNavItem[] = [
  { to: "/projects", label: "Overview", group: "Index", end: true },
  {
    to: "/projects/client-portal",
    label: "Client Portal",
    group: "Production Systems",
    tag: "Multi-tenant",
    icon: FiLayers,
  },
  {
    to: "/projects/load-balancer-monitoring",
    label: "Load Balancer",
    group: "Production Systems",
    tag: "Observability",
    icon: FiActivity,
  },
  {
    to: "/projects/vitech",
    label: "ViTech",
    group: "Production Systems",
    tag: "Realtime",
    icon: FiCpu,
  },
  {
    to: "/projects/logistics",
    label: "Logistics",
    group: "Production Systems",
    tag: "Operations",
    icon: FiTruck,
  },
  {
    to: "/projects/recycling-platform",
    label: "Recycling Platform",
    group: "Production Systems",
    tag: "Marketplace",
    icon: FiRefreshCw,
  },
  {
    to: "/projects/devcp",
    label: "DevCP",
    group: "Side Builds",
    tag: "Control Plane",
    icon: FiTerminal,
  },
  {
    to: "/projects/stackmap",
    label: "StackMap",
    group: "Side Builds",
    tag: "Architecture",
    icon: FiMap,
  },
  {
    to: "/projects/printset",
    label: "PrintSet",
    group: "Side Builds",
    tag: "Tooling",
    icon: FiPrinter,
  },
  {
    to: "/projects/huntxp",
    label: "HuntXP",
    group: "Side Builds",
    tag: "Gamified",
    icon: FiAward,
  },
  {
    to: "/projects/finance",
    label: "Finance",
    group: "Side Builds",
    tag: "Ledger",
    icon: FiTrendingUp,
  },
  {
    to: "/projects/virtual-office",
    label: "Virtual Spaces",
    group: "Side Builds",
    tag: "Spatial",
    icon: FiGrid,
  },
]

export const PROJECT_NAV_GROUPS: Exclude<ProjectNavGroup, "Index">[] = [
  "Production Systems",
  "Side Builds",
]
