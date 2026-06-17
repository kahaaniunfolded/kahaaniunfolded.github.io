// An antique section divider: two tapering rules flanking a small glowing
// diamond with dot accents. `tone` keeps it legible on dark vs. golden ground.
export function Divider({ tone = 'gold' }) {
  const c =
    tone === 'bronze'
      ? { line: 'rgba(122,71,32,.6)', core: '#7A4720', glow: 'rgba(122,71,32,.45)' }
      : { line: 'rgba(231,178,60,.55)', core: '#E7B23C', glow: 'rgba(231,178,60,.5)' }

  return (
    <div
      role="separator"
      aria-hidden="true"
      className="relative z-[1] mx-auto flex w-full max-w-[1180px] items-center justify-center gap-3 px-6 py-[clamp(22px,5vw,54px)]"
    >
      <span
        className="h-px w-full max-w-[260px] flex-1"
        style={{ background: `linear-gradient(90deg, transparent, ${c.line})` }}
      />
      <span
        className="block h-1 w-1 rounded-full"
        style={{ background: c.core, boxShadow: `0 0 8px ${c.glow}` }}
      />
      <span
        className="relative block h-[11px] w-[11px] rotate-45 border"
        style={{ borderColor: c.core, boxShadow: `0 0 14px ${c.glow}` }}
      >
        <span className="absolute inset-[3px]" style={{ background: c.core }} />
      </span>
      <span
        className="block h-1 w-1 rounded-full"
        style={{ background: c.core, boxShadow: `0 0 8px ${c.glow}` }}
      />
      <span
        className="h-px w-full max-w-[260px] flex-1"
        style={{ background: `linear-gradient(90deg, ${c.line}, transparent)` }}
      />
    </div>
  )
}
