import TokenTable from "../features/tokens/components/TokenTable";

export default function Page() {
  return (
    <main className="min-h-screen w-screen bg-gradient-to-br from-black via-zinc-900 to-black px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-white">
          Market Overview
        </h1>

        <TokenTable />
      </div>
    </main>
  )
}
