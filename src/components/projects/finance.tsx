import {
  FiActivity,
  FiCalendar,
  FiDatabase,
  FiLock,
  FiMessageSquare,
  FiSmartphone,
  FiTrendingUp,
} from "react-icons/fi"
import ProjectOverview from "./ProjectOverview"

export default function Finance() {
  return (
    <ProjectOverview
      kicker="Personal finance · 2026"
      title="Finance PWA"
      intro="A personal finance PWA whose AI assistant can read and act on the same accounts, ledger, budgets, bills, and investments as the UI — with the security boundary kept on the server."
      icon={FiTrendingUp}
      stack={[
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Drizzle",
        "TanStack Query",
        "Vercel AI SDK",
        "MCP",
        "Tailwind",
        "Vercel",
      ]}
      tags={["PWA", "AI", "MCP", "Security"]}
      meta={[
        { label: "Role", value: "Personal project" },
        { label: "Timeline", value: "2026" },
        { label: "Hosting", value: "Vercel · personal use" },
      ]}
      brief={{
        what: {
          title: "A ledger the assistant can use.",
          points: [
            "Accounts and ledger: cash, liabilities, and receivables; income, expenses, transfers, loans, lending, and debt collection.",
            "Planning: monthly budgets with category caps, plus fixed, variable, and installment bills and subscriptions.",
            "Investments and assistant: venture groupings track capital, returns, and ROI, while the assistant queries and acts on the same records.",
          ],
        },
        how: {
          title: "One source of truth.",
          points: [
            "Balances: only Server Actions write them; the client never sets them directly.",
            "Assistant: it uses the same service layer as the UI, so there is no second copy of the data.",
            "Keys: provider secrets stay encrypted on the server; tool calls are authenticated and filtered by userId.",
          ],
        },
      }}
      features={[
        {
          title: "Accounts & ledger",
          text: "Accounts separate cash, liabilities, and receivables; transactions cover income, expenses, transfers, loans, lending, and debt collection.",
          icon: FiDatabase,
        },
        {
          title: "Budgets",
          text: "Monthly category caps with progress states and budget status available to the assistant.",
          icon: FiActivity,
        },
        {
          title: "Bills & subscriptions",
          text: "Fixed, variable, and installment schedules with paid, due-soon, and estimated recurring states.",
          icon: FiCalendar,
        },
        {
          title: "Investments",
          text: "Venture groupings track capital, returns, net profit, and ROI.",
          icon: FiTrendingUp,
        },
        {
          title: "AI assistant",
          text: "Streaming tool results and contextual output across accounts, transactions, budgets, bills, notes, and investments.",
          icon: FiMessageSquare,
        },
        {
          title: "Notes & MCP",
          text: "Notes as a tool domain, sanitized tool output, and an MCP server scoped to the user's existing rights.",
          icon: FiLock,
        },
      ]}
      preview={{
        src: "/assets/projects/finance/ai-assistant.webp",
        alt: "Finance PWA AI assistant screen",
        width: 1440,
        height: 1000,
      }}
      gallery={[
        {
          src: "/assets/projects/finance/ai-assistant.webp",
          alt: "Finance AI assistant analyzing the month's biggest expenses, flagging unusual spend, and showing its reasoning",
        },
        {
          src: "/assets/projects/finance/investments.webp",
          alt: "Finance investments view with capital, returns, net profit, and ROI per venture",
        },
        {
          src: "/assets/projects/finance/bills.webp",
          alt: "Finance bills view with paid, due-soon, and estimated recurring schedules",
        },
      ]}
      notes={[
        {
          label: "Ledger",
          text: "Only Server Actions write balances; clients never do.",
          icon: FiDatabase,
        },
        {
          label: "AI boundary",
          text: "Provider keys use AES-256-GCM encryption on the server; tool calls are filtered by userId.",
          icon: FiLock,
        },
        {
          label: "Offline",
          text: "The PWA caches reads with cache-first TanStack Query views, background revalidation, and a one-hand mobile nav.",
          icon: FiSmartphone,
        },
      ]}
      nextHref="/projects/huntxp"
      nextLabel="Next: HuntXP"
    />
  )
}
