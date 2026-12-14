import { Link } from "react-router-dom"
import HomeNav from "../components/home/HomeNav"
import SiteFooter from "../components/home/SiteFooter"
import StackTile from "../components/home/StackTile"
import { stackGroups } from "../components/home/stackData"

export default function Stack() {
  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#11161D] antialiased">
      <HomeNav showExperience={false} />

      <main className="mx-auto max-w-[900px] px-5 pb-16 pt-8 sm:px-8">
        <header className="border-b border-slate-300 pb-6">
          <Link
            to="/#stack"
            className="rounded-sm text-sm font-semibold text-teal-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            <span aria-hidden="true">← </span>Back to home
          </Link>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-5xl">
            Stack &amp; workflows
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            The tools I use to plan, build, and operate software.
          </p>
        </header>

        {stackGroups.map(({ title, description, tools }) => (
          <section key={title} className="border-b border-slate-300 py-6">
            <h2 className="text-sm font-semibold text-teal-700">{title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {description}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-8">
              {tools.map((tool) => <StackTile key={tool.name} tool={tool} />)}
            </div>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  )
}
