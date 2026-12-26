export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">Memuat halaman…</span>

      <div className="mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-2xl">
          <div className="h-3 w-32 rounded-full bg-ink/[0.07]" />
          <div className="mt-3.5 h-10 w-56 rounded-2xl bg-ink/[0.08] sm:h-12 sm:w-72" />
          <div className="mt-4 h-4 w-full max-w-xl rounded-full bg-ink/[0.06]" />
          <div className="mt-2 h-4 w-2/3 max-w-md rounded-full bg-ink/[0.06]" />
        </div>
        <div className="h-9 w-40 shrink-0 rounded-full bg-ink/[0.06]" />
      </div>

      <div className="glass rounded-[28px] p-3 sm:rounded-[30px] sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="card-inset h-24 rounded-[20px] sm:h-28" />
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="glass h-56 rounded-[28px] sm:h-64 sm:rounded-[30px]" />
        ))}
      </div>
    </div>
  )
}
