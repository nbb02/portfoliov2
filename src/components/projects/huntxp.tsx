import {
  FiAward,
  FiBriefcase,
  FiCpu,
  FiDatabase,
  FiFileText,
  FiLock,
  FiUsers,
} from "react-icons/fi"
import ProjectOverview from "./ProjectOverview"

export default function HuntXP() {
  return (
    <ProjectOverview
      kicker="Personal platform · 2026"
      title="HuntXP"
      intro="A gamified job-hunting workbench that turns applications into a pipeline, parses a resume into structured data, and runs AI coaching locally in the browser or with an explicit cloud model."
      icon={FiAward}
      stack={[
        "Next.js",
        "React",
        "TypeScript",
        "WebLLM",
        "Llama 3.2",
        "FastAPI",
        "PostgreSQL",
        "Redis",
        "Zustand",
      ]}
      tags={[
        "AI in the browser",
        "WebLLM",
        "Resume parsing",
        "Points & levels",
        "Pipeline",
      ]}
      meta={[
        { label: "Role", value: "Personal project" },
        { label: "Timeline", value: "2026" },
        { label: "Focus", value: "Local-first AI, pipeline, profiles" },
      ]}
      brief={{
        what: {
          title: "From first application to offer.",
          points: [
            "Pipeline: status tracking, job details, and a paged kanban workspace across applied, interview, offer, and rejected.",
            "Momentum: XP, levels, and a leaderboard derived from application activity.",
            "Profile and AI: public profile visibility controls, resume parsing, and a Job AI workbench for matching, documents, and prep.",
          ],
        },
        how: {
          title: "Data before the model.",
          points: [
            "Resume parsing: PDF, DOCX, and TXT inputs become structured work history and skills with guided and raw JSON views.",
            "Inference: WebLLM runs Llama 3.2 in the browser with optional cloud model selection.",
            "XP and leaderboard position are derived from activity, never entered by hand.",
          ],
        },
      }}
      features={[
        {
          title: "Application pipeline",
          text: "Status tracking, job details, and a paged kanban workspace for every application.",
          icon: FiBriefcase,
        },
        {
          title: "Progress & leaderboard",
          text: "XP, levels, and a global leaderboard that reward consistent momentum.",
          icon: FiAward,
        },
        {
          title: "Public profile",
          text: "Profile visibility controls, skills, achievements, and a live HTML/CSS branding preview.",
          icon: FiUsers,
        },
        {
          title: "Resume parsing",
          text: "PDF, DOCX, and TXT resumes become structured work history and skills with guided and raw JSON views.",
          icon: FiFileText,
        },
        {
          title: "Job AI workbench",
          text: "Skill-match scoring, saved resume context, dedicated Chat, Docs, and Prep tabs, suggested questions, and a separate reasoning view.",
          icon: FiCpu,
        },
        {
          title: "Flexible AI runtime",
          text: "Loads WebLLM/MLC on demand for local Llama 3.2 inference, with optional cloud model selection.",
          icon: FiLock,
        },
      ]}
      preview={{
        src: "/assets/projects/huntxp/homepage.webp",
        alt: "HuntXP homepage with the application pipeline",
        width: 1800,
        height: 974,
      }}
      gallery={[
        {
          src: "/assets/projects/huntxp/homepage.webp",
          alt: "HuntXP landing page with the momentum engine and feature overview",
        },
        {
          src: "/assets/projects/huntxp/pipeline.webp",
          alt: "HuntXP application pipeline grouped by status with XP per card",
        },
        {
          src: "/assets/projects/huntxp/job-ai.webp",
          alt: "HuntXP Job AI workbench showing a strengths and gaps analysis for a role",
        },
        {
          src: "/assets/projects/huntxp/resume-ai.webp",
          alt: "HuntXP Resume AI parsing a resume into a structured profile",
        },
        {
          src: "/assets/projects/huntxp/leaderboard.webp",
          alt: "HuntXP leaderboard ranking demo hunters by momentum XP",
        },
        {
          src: "/assets/projects/huntxp/profile.webp",
          alt: "HuntXP profile customization with skills, HTML/CSS, and a live preview",
        },
      ]}
      notes={[
        {
          label: "Privacy",
          text: "Resume parsing and local inference stay in the browser unless a cloud model is explicitly selected.",
          icon: FiLock,
        },
        {
          label: "Structure",
          text: "Resumes become work history and skills before the model sees them.",
          icon: FiFileText,
        },
        {
          label: "Persistence",
          text: "Server routes store the pipeline and profile while the AI workbench runs locally.",
          icon: FiDatabase,
        },
      ]}
      nextHref="/projects/recycling-platform"
      nextLabel="Next: Recycling Platform"
    />
  )
}
