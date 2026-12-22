import {
  FiBox,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiLayers,
  FiLink,
  FiShield,
  FiUsers,
} from "react-icons/fi"
import { PortalArt } from "../home/ProjectArt"
import ProjectOverview from "./ProjectOverview"

export default function ClientPortal() {
  return (
    <ProjectOverview
      kicker="Enterprise platform · May–Dec 2026"
      title="Client Portal Platform"
      intro="An existing multi-tenant operations portal covering CRM, project delivery, and modular add-ons. I contributed across tenancy, authorization, integrations, and delivery workflows."
      icon={FiUsers}
      art={<PortalArt className="h-52 w-full" />}
      stack={[
        "React",
        "TypeScript",
        "Laravel",
        "Inertia.js",
        "Tailwind",
        "Redis",
        "MySQL",
        "AWS",
      ]}
      tags={["Multiple clients", "Authorization", "Add-on modules"]}
      meta={[
        { label: "Role", value: "Software Developer" },
        { label: "Timeline", value: "May 2026 – December 2026" },
        {
          label: "Focus",
          value: "Tenancy, authorization, reliable delivery",
        },
      ]}
      brief={{
        what: {
          title: "A shared operating system for client work.",
          points: [
            "CRM and delivery: pipelines, deals, contacts, tasks, approvals, and audit trails.",
            "Add-ons: isolated routes and versioned modules that ship without modifying core code.",
            "Integrations and tooling: accounting, commerce, calendar, email, and messaging behind permission checks, with agent tools inheriting user rights.",
          ],
        },
        how: {
          title: "Tenant boundaries first.",
          points: [
            "Tenancy: resolve the tenant at the request boundary and scope every read, write, and API call.",
            "Authorization: role checks and policy-based access in front of sensitive actions, with audit trails tied to real actors.",
            "Reliable delivery: additive migrations, deployment verification, tenant-boundary tests, verified webhooks, and idempotent retries with explicit failures.",
          ],
        },
      }}
      features={[
        {
          title: "CRM & delivery workflows",
          text: "Pipelines, deals, contacts, tasks, approvals, and audit trails in one shared workspace.",
          icon: FiBriefcase,
        },
        {
          title: "Modular add-ons",
          text: "Isolated routes and versioned modules that ship without modifying core code.",
          icon: FiBox,
        },
        {
          title: "Integrations",
          text: "Accounting, commerce, calendar, email, and messaging integrations behind permission checks.",
          icon: FiLink,
        },
        {
          title: "Permission-scoped tooling",
          text: "Agent and integration tools inherit the user's existing rights instead of expanding them.",
          icon: FiShield,
        },
      ]}
      notes={[
        {
          label: "Tenant isolation",
          text: "Requests resolve a tenant at the boundary, and tenant-boundary tests cover the edges.",
          icon: FiLayers,
        },
        {
          label: "Secure integrations",
          text: "Webhook verification, tenant-scoped API access, idempotent retries, and explicit failure handling.",
          icon: FiLink,
        },
        {
          label: "Audit trail",
          text: "Sensitive actions record the actor and the change.",
          icon: FiFileText,
        },
        {
          label: "Additive delivery",
          text: "Additive migrations and deployment verification keep releases reversible and observable.",
          icon: FiCheckCircle,
        },
      ]}
      nextHref="/projects/logistics"
      nextLabel="Next: Logistics & Realtime Booking"
    />
  )
}
