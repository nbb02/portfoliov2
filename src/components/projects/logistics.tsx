import {
  FiActivity,
  FiCreditCard,
  FiDollarSign,
  FiKey,
  FiMapPin,
  FiRadio,
  FiServer,
  FiTruck,
  FiUsers,
} from "react-icons/fi"
import { LogisticsArt } from "../home/ProjectArt"
import ProjectOverview from "./ProjectOverview"

export default function Logistics() {
  return (
    <ProjectOverview
      kicker="Public delivery booking · 2025–2026"
      title="Logistics & Realtime Booking"
      intro="A public delivery booking platform with live tracking. I joined after the core booking system was in place and worked on business booking rules for shared dispatch, drop-off PIN verification, rider-customer bidding, payment integration, observability, and cloud operations."
      icon={FiTruck}
      art={<LogisticsArt className="h-52 w-full" />}
      stack={[
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MySQL",
        "Redis",
        "Socket.IO",
        "BullMQ",
        "AWS",
        "Docker",
      ]}
      tags={["Delivery booking", "Dispatch rules", "Payments", "Observability"]}
      meta={[
        { label: "Role", value: "Software Engineer" },
        { label: "Timeline", value: "Sep 2025 – Mar 2026" },
        {
          label: "Focus",
          value: "Dispatch rules, payments, observability, platform operations",
        },
      ]}
      brief={{
        what: {
          title: "Two booking types, one dispatch system.",
          points: [
            "Existing platform: public delivery booking with live tracking; the core booking and dispatch system was already in place when I joined.",
            "Platform features: I built drop-off PIN verification and rider-customer bidding, plus business accounts across React and TypeScript flows and Node.js/Express services using MySQL, Redis, and Socket.IO live updates.",
            "Payments and background work: payment integration and payment-status webhooks track payment state, while BullMQ runs background jobs off the request path.",
          ],
        },
        how: {
          title: "Rules rolled out one at a time.",
          points: [
            "Driver visibility: business and regular bookings share dispatch, but each exposes drivers differently; I implemented the business rule separately.",
            "Search radius: expansion also follows different rules for each booking type, so I added that change on its own.",
            "Verify both: I checked each rule's effect on both booking types before moving on to the next.",
          ],
        },
      }}
      features={[
        {
          title: "Business accounts (B2B)",
          text: "Business account support for B2B customers booking deliveries in the same platform.",
          icon: FiUsers,
        },
        {
          title: "Rider-customer bidding",
          text: "Riders and customers negotiate a price before dispatch.",
          icon: FiDollarSign,
        },
        {
          title: "Live tracking",
          text: "Live location updates and dispatch state stream over Socket.IO and WebSockets.",
          icon: FiMapPin,
        },
        {
          title: "Drop-off PIN verification",
          text: "A PIN confirms the handoff when a delivery reaches drop-off.",
          icon: FiKey,
        },
        {
          title: "Payments",
          text: "Payment integration and payment-status webhooks keep booking payment state in sync.",
          icon: FiCreditCard,
        },
        {
          title: "Vehicle types",
          text: "Implemented taxi, tricycle, and four-wheel vehicle options for bookings.",
          icon: FiTruck,
        },
        {
          title: "Shared dispatch",
          text: "One dispatch flow serves business and regular bookings, backed by MySQL, Redis, and BullMQ.",
          icon: FiRadio,
        },
      ]}
      notes={[
        {
          label: "Dispatch rules",
          text: "Separate business-booking rules for driver visibility and search-radius expansion in shared dispatch, each checked against both booking types.",
          icon: FiTruck,
        },
        {
          label: "Observability",
          text: "Set up and owned observability across metrics, dashboards, logs, alerts, and application monitoring.",
          icon: FiActivity,
        },
        {
          label: "Infrastructure",
          text: "Operated cloud infrastructure on AWS, handled a cache migration, and maintained platform reliability.",
          icon: FiServer,
        },
      ]}
      nextHref="/projects/load-balancer-monitoring"
      nextLabel="Next: Load Balancer + Observability"
    />
  )
}
