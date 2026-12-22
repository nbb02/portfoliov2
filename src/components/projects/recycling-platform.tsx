import {
  FiAward,
  FiCalendar,
  FiGrid,
  FiHeart,
  FiLink,
  FiServer,
  FiUsers,
} from "react-icons/fi"
import { RecyclingArt } from "../home/ProjectArt"
import ProjectOverview from "./ProjectOverview"

export default function RecyclingPlatform() {
  return (
    <ProjectOverview
      kicker="Social & blockchain · 2024–2025"
      title="Recycling Platform"
      intro="A community recycling platform where verified collections earn points, unlock tiers, and redeem at partner stores — with a blockchain-backed transaction ledger."
      icon={FiHeart}
      art={<RecyclingArt className="h-52 w-full" />}
      stack={["Laravel", "PHP", "MySQL", "Sanctum", "Tailwind", "Vite", "Docker"]}
      tags={["Social", "Blockchain", "Community", "Rewards", "QR verification"]}
      meta={[
        { label: "Role", value: "Full Stack Developer" },
        { label: "Timeline", value: "2024–2025" },
        { label: "Context", value: "Community platform" },
      ]}
      brief={{
        what: {
          title: "A reward loop for three audiences.",
          points: [
            "Residents: log collections, earn points, unlock tiers, and redeem rewards.",
            "Partners: manage stock, exchanges, and reimbursements.",
            "Admins: approve events, collections, and reward issuance.",
          ],
        },
        how: {
          title: "Verified by QR, recorded on chain.",
          points: [
            "Three roles share one API; Sanctum and role middleware keep permissions in one place.",
            "QR codes expire, so a screenshot cannot be replayed later.",
            "Verification compares the expected payload with the blockchain node; hashes record rewards without user data on-chain, and failed checks can be retried.",
          ],
        },
      }}
      features={[
        {
          title: "Role-based access",
          text: "Residents, partner stores, and admins share one Laravel API with Sanctum tokens and role middleware.",
          icon: FiUsers,
        },
        {
          title: "Collections & points",
          text: "A recyclables catalog with per-type point values, collection logging, and points based on cumulative kilograms.",
          icon: FiHeart,
        },
        {
          title: "QR verification",
          text: "Time-limited QR codes cover recycling collections, reward exchanges, and event check-in.",
          icon: FiGrid,
        },
        {
          title: "Tiers & rewards",
          text: "Cumulative kilograms unlock tiers; partner-store carts track stock and point exchanges.",
          icon: FiAward,
        },
        {
          title: "Community events",
          text: "Event participation, attendance, approvals, and point distribution.",
          icon: FiCalendar,
        },
        {
          title: "Blockchain ledger",
          text: "Collections, exchanges, reimbursements, and tier rewards store a transaction hash, with admin retries for failed verification.",
          icon: FiLink,
        },
      ]}
      notes={[
        {
          label: "Role model",
          text: "Three role-specific static frontends under public/html share one API and role-scoped middleware.",
          icon: FiUsers,
        },
        {
          label: "QR flows",
          text: "Time-limited codes verify collections, exchanges, and event attendance.",
          icon: FiGrid,
        },
        {
          label: "Chain record",
          text: "The verification endpoint compares expected data with the blockchain node; reward events store a transaction hash and can be retried.",
          icon: FiLink,
        },
        {
          label: "Platform",
          text: "Laravel 12/PHP 8.2, Sanctum, MySQL, queued notifications and transactional mail, Docker, and Vite/Tailwind.",
          icon: FiServer,
        },
      ]}
      nextHref="/projects/virtual-office"
      nextLabel="Next: Virtual Spaces"
    />
  )
}
