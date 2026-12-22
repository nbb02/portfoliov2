import type { IconType } from "react-icons"
import { FiCpu } from "react-icons/fi"
import { FaAws } from "react-icons/fa"
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGrafana,
  SiGo,
  SiInertia,
  SiJavascript,
  SiJira,
  SiLaravel,
  SiLinear,
  SiModelcontextprotocol,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRust,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVite,
} from "react-icons/si"

import antigravityLogo from "../../assets/stack/antigravity.svg"
import codexLogo from "../../assets/stack/codex.svg"
import hermesLogo from "../../assets/stack/hermes.svg"
import openCodeLogo from "../../assets/stack/opencode.png"

export type StackTool = { name: string; shortName?: string } & (
  | { logo: string }
  | { icon: IconType; color: string }
)

const engineering: StackTool[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#000000" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", shortName: "Postgres", icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Grafana", icon: SiGrafana, color: "#F46800" },
  { name: "Prometheus", icon: SiPrometheus, color: "#E6522C" },
  { name: "Loki", icon: SiGrafana, color: "#F46800" },
  { name: "NGINX", icon: SiNginx, color: "#009639" },
  { name: "Inertia.js", icon: SiInertia, color: "#9553E9" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "TanStack", icon: SiReactquery, color: "#FF4154" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
]

const codex = { name: "Codex", logo: codexLogo }
const hermes = { name: "Hermes", logo: hermesLogo }

const ai: StackTool[] = [
  codex,
  { name: "Antigravity", logo: antigravityLogo },
  { name: "OpenCode", logo: openCodeLogo },
]

const exploring: StackTool[] = [
  { name: "Rust", icon: SiRust, color: "#CE422B" },
  { name: "GPUI", icon: FiCpu, color: "#D97706" },
  { name: "Tauri", icon: SiTauri, color: "#24C8D8" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Go", icon: SiGo, color: "#00ADD8" },
]

const planning: StackTool[] = [
  { name: "Jira", icon: SiJira, color: "#0C66E4" },
  { name: "Linear", icon: SiLinear, color: "#5E6AD2" },
]

const integrations: StackTool[] = [
  hermes,
  { name: "MCP integrations", shortName: "MCP", icon: SiModelcontextprotocol, color: "#0F766E" },
]

const featuredEngineering = [
  "MySQL",
  "React",
  "Next.js",
  "Laravel",
  "TypeScript",
  "Node.js",
  "Redis",
  "AWS",
  "Docker",
  "Grafana",
]

export const stackPreview = [
  ...engineering.filter(({ name }) => featuredEngineering.includes(name)),
  ...ai,
  ...planning,
  ...integrations,
]

export const stackGroups = [
  {
    title: "Engineering",
    description: "Frameworks, databases, infrastructure, and observability.",
    tools: engineering,
  },
  {
    title: "Exploring",
    description:
      "Building desktop tools with Rust, GPUI, and Tauri, and exploring API development with Python, FastAPI, and Go.",
    tools: exploring,
  },
  {
    title: "AI tools",
    description: "Explore approaches and work through code changes with repository context.",
    tools: ai,
  },
  {
    title: "Project management",
    description: "Scope work, prioritize issues, and track delivery.",
    tools: planning,
  },
  {
    title: "Automation & integrations",
    description: "Automate recurring work and bring project context into agent sessions.",
    tools: integrations,
  },
]
