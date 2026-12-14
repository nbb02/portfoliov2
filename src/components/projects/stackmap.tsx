import { FiCloud, FiKey, FiMap } from "react-icons/fi"
import ProjectOverview, { type ProjectBrief } from "./ProjectOverview"
import ProjectShowcase, { type ShowcaseTab } from "./ProjectShowcase"

const BRIEF: ProjectBrief = {
  what: {
    title: "One map for systems and infrastructure.",
    points: [
      "Views: combine projects and cloud resources, or focus on projects, cloud, or credential relationships.",
      "Explore: filter by environment and project type, search, and trace the impact of shared keys.",
      "History: record rotation metadata locally without storing credential values.",
    ],
  },
  how: {
    title: "Arrange, inspect, and take the map with you.",
    points: [
      "ELK lays out project flows and groups cloud resources into account boundaries.",
      "Custom views can filter a base view or define a focused board of nodes and links.",
      "Export the map as PNG or SVG, back up workspace JSON and rotation history, or publish a standalone HTML snapshot.",
    ],
  },
}

const SHOWCASE: ShowcaseTab[] = [
  {
    id: "system",
    label: "System map",
    kicker: "01 · Connected systems",
    headline: "See apps, services, and infrastructure together.",
    body: "The merged view brings project and cloud nodes into one graph. ELK arranges the relationships, with cloud account boundaries grouping resources.",
    bullets: [
      "Switch between system, project, and cloud views.",
      "Filter environments or project types, then search by name or description.",
      "Shared components remain visible across production and staging.",
    ],
    caption: "Synthetic Demo SaaS workspace showing project and cloud relationships.",
    images: [
      {
        src: "/assets/projects/stackmap/system-map-closeup.png",
        alt: "StackMap synthetic system map showing sample apps connected to cloud infrastructure",
        width: 2090,
        height: 1230,
      },
    ],
  },
  {
    id: "credentials",
    label: "Key impact",
    kicker: "02 · Credential relationships",
    headline: "Trace a key to the systems that use it.",
    body: "The credential view shows labeled keys and their consumers. Select a key to inspect its blast radius, access list, and local rotation history.",
    bullets: [
      "Filter shared credential relationships by environment.",
      "Log rotation date, operator, and note locally; values are labels and metadata, not secrets.",
      "Export a JSON backup that includes rotation history.",
    ],
    caption: "Synthetic credential labels and example access metadata only.",
    images: [
      {
        src: "/assets/projects/stackmap/credential-impact-closeup.png",
        alt: "StackMap sample credential view with a selected key and connected consumers",
        width: 1550,
        height: 790,
      },
    ],
  },
  {
    id: "portable",
    label: "Portable & editable",
    kicker: "03 · Your map, your workflow",
    headline: "Customize a view, export it, or edit through MCP.",
    body: "Custom views can filter existing data or create a curated board. Standalone publishing bundles the current map into HTML, and the MCP server exposes tools for reading and updating local workspace files.",
    bullets: [
      "Export the rendered map to PNG or SVG.",
      "Publish a standalone HTML snapshot or build a Windows executable.",
      "MCP tools list workspaces, edit nodes and links, inspect shared keys, and log rotations.",
    ],
    caption: "Standalone publishing and MCP editing are local workflows; no public demo is linked.",
    images: [
      {
        src: "/assets/projects/stackmap/system-map-closeup.png",
        alt: "Synthetic StackMap workspace used to illustrate portable map workflows",
        width: 2090,
        height: 1230,
      },
    ],
  },
]

const NOTES = [
  {
    label: "Views",
    text: "Project, cloud, merged, credential, and custom views use the same workspace data.",
    icon: FiMap,
  },
  {
    label: "Relationships",
    text: "ELK lays out project flows and account-grouped infrastructure; filters preserve shared nodes.",
    icon: FiCloud,
  },
  {
    label: "Local-first",
    text: "Rotation history and workspace files stay local; credential values are never stored.",
    icon: FiKey,
  },
] as const

export default function StackMap() {
  return (
    <ProjectOverview
      kicker="Local-first infrastructure map · 2026"
      title="StackMap"
      intro="A local-first map for understanding how projects, cloud resources, and credential labels connect. Switch views, filter relationships, record rotation history, and export a portable snapshot."
      stack={["React", "TypeScript", "React Flow", "ELKjs", "MCP"]}
      tags={["Infrastructure mapping", "Local-first", "Standalone export"]}
      meta={[
        { label: "Role", value: "Design & development · Personal project" },
        { label: "Focus", value: "Systems, cloud, and credential relationships" },
        { label: "Status", value: "Local application · 2026" },
      ]}
      brief={BRIEF}
      preview={{
        src: "/assets/projects/stackmap/system-map-closeup.png",
        alt: "Synthetic StackMap system map preview",
        width: 2090,
        height: 1230,
      }}
      showcase={
        <ProjectShowcase
          title="Inside StackMap"
          intro="A tour of the map views, credential relationships, and local workflows."
          tabs={SHOWCASE}
        />
      }
      notes={NOTES}
      nextHref="/projects"
      nextLabel="Back to project index"
    />
  )
}
