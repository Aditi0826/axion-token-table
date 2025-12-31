export default function TokenTableSkeleton() {
  return (
    <div className="w-full px-6 py-6">
      <div className="h-6 w-40 rounded bg-white/10 mb-4 animate-pulse" />

      <div className="w-full rounded-xl border border-white/10 p-4 space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-10 w-full rounded bg-white/10 animate-pulse"
          />
        ))}
      </div>
    </div>
  )
}
