import { useRef } from "react"
import { Link } from "react-router-dom"
import StackTile from "./StackTile"
import { stackPreview } from "./stackData"
import { useStackRipple } from "./useStackRipple"

export default function StackSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  useStackRipple(gridRef)

  return (
    <section id="stack" className="mt-2 scroll-mt-6 border-t border-slate-300 pt-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-teal-700">Stack</h2>
        <Link
          to="/stack"
          className="rounded-sm text-sm font-semibold text-teal-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
        >
          View full stack <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div
        ref={gridRef}
        className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8 xl:grid-cols-16"
      >
        {stackPreview.map((tool) => (
          <StackTile key={tool.name} tool={tool} compact />
        ))}
      </div>
    </section>
  )
}
