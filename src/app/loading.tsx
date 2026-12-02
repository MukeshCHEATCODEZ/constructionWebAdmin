export default function Loading() {
  return (
    <div className="min-h-screen bg-[#111315] p-8">
      <div className="mx-auto max-w-7xl space-y-6 animate-pulse">
        <div className="h-10 w-48 rounded-lg bg-white/10" />
        <div className="h-64 w-full rounded-2xl bg-white/10" />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-48 rounded-xl bg-white/10" />
          <div className="h-48 rounded-xl bg-white/10" />
          <div className="h-48 rounded-xl bg-white/10" />
        </div>
      </div>
    </div>
  );
}
