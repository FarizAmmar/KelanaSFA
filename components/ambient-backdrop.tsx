export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="ambient-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_12%_0%,rgba(255,255,255,0.95),transparent_58%)]" />
      <div className="absolute -top-48 -left-40 size-[720px] rounded-full bg-[radial-gradient(circle,rgba(143,193,255,0.52)_0%,rgba(143,193,255,0.34)_30%,rgba(143,193,255,0.12)_55%,rgba(143,193,255,0)_72%)]" />
      <div className="absolute top-[12%] -right-40 size-[680px] rounded-full bg-[radial-gradient(circle,rgba(159,224,187,0.5)_0%,rgba(159,224,187,0.3)_32%,rgba(159,224,187,0.1)_58%,rgba(159,224,187,0)_74%)]" />
      <div className="absolute -bottom-56 left-[16%] size-[720px] rounded-full bg-[radial-gradient(circle,rgba(255,211,154,0.46)_0%,rgba(255,211,154,0.28)_32%,rgba(255,211,154,0.09)_58%,rgba(255,211,154,0)_74%)]" />
      <div className="absolute -right-28 -bottom-44 size-[660px] rounded-full bg-[radial-gradient(circle,rgba(183,198,255,0.5)_0%,rgba(183,198,255,0.3)_32%,rgba(183,198,255,0.1)_58%,rgba(183,198,255,0)_74%)]" />
    </div>
  )
}
