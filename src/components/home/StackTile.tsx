import type { StackTool } from "./stackData"

export default function StackTile({
  tool,
  compact = false,
}: {
  tool: StackTool
  compact?: boolean
}) {
  const size = compact ? 20 : 20
  const label = compact ? (tool.shortName ?? tool.name) : tool.name

  return (
    <div
      title={compact ? tool.name : undefined}
      className={`flex flex-col items-center rounded-xl border border-slate-200 bg-white/50 text-center transition-colors hover:border-slate-300 hover:bg-white ${
        compact ? "justify-center gap-1.5 px-1 py-2" : "gap-1.5 px-1.5 py-2.5"
      }`}
    >
      {"logo" in tool ? (
        <img
          src={tool.logo}
          width={tool.name === "Hermes" ? 20 : size}
          height={20}
          className={`shrink-0 object-contain ${tool.name === "Hermes" ? "h-5 w-5" : "h-5 w-5"}`}
          alt=""
        />
      ) : (
        <tool.icon size={size} style={{ color: tool.color }} aria-hidden="true" />
      )}
      <span className={`font-semibold leading-tight text-slate-600 ${
        compact ? "text-[11px]" : "text-[11px]"
      }`}>
        {label}
      </span>
    </div>
  )
}
