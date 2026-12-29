export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="ambient-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(100%_70%_at_50%_0%,rgba(125,170,255,0.3),transparent_62%)]" />
      <div className="absolute -top-64 -right-48 size-[680px] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.3)_0%,rgba(124,92,255,0.12)_42%,transparent_72%)]" />
      <div className="absolute -bottom-72 -left-48 size-[680px] rounded-full bg-[radial-gradient(circle,rgba(34,196,238,0.26)_0%,transparent_68%)]" />
    </div>
  )
}
