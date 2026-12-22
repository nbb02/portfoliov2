export type RoleItem = {
  title: string
  company: string
  range: string
  highlights: string[]
  current?: boolean
}

export const JOURNEY_ROLES: RoleItem[] = [
  {
    title: "Software Developer",
    company: "Enterprise Software Company*",
    range: "May 2026 – December 2026",
    highlights: [
      "Contributed to an existing multi-tenant portal covering CRM, project delivery, and modular add-ons.",
      "Worked on tenant isolation, authorization boundaries, audit trails, and secure integrations.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Logistics and Technology Company*",
    range: "Sep 2025 – Mar 2026",
    highlights: [
      "Contributed to an existing public delivery booking platform with live tracking, adding business booking rules to shared dispatch, drop-off PIN verification, rider-customer bidding, payment integration, and performance work.",
      "Operated AWS cloud infrastructure, set up and ran observability, handled a cache migration, and mentored a teammate on complex frontend flows.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Freelance",
    range: "Jan 2025 – Sep 2025",
    highlights: [
      "Delivered client web applications with React, Laravel, and MySQL.",
      "Built full-stack solutions with Next.js and MongoDB.",
    ],
  },
  {
    title: "Intern to Junior Back-End Developer",
    company: "Technology Solutions Provider*",
    range: "Jan 2025 – Sep 2025",
    highlights: [
      "Developed Node.js and Express services integrated with MySQL.",
      "Assisted with server deployment, configuration, and maintenance.",
    ],
  },
]
