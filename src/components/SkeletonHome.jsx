export default function SkeletonHome() {
  return (
    <div className="min-h-screen bg-obsidian text-slate-100 px-4 pt-6 pb-24">
      <div className="max-w-3xl mx-auto h-14 rounded-full glass-floating px-5 flex items-center justify-between">
        <div className="w-28 h-7 rounded-lg skeleton-shimmer" />
        <div className="hidden sm:flex gap-4">
          <div className="w-16 h-4 rounded-full skeleton-shimmer" />
          <div className="w-16 h-4 rounded-full skeleton-shimmer" />
        </div>
        <div className="w-24 h-9 rounded-full skeleton-shimmer" />
      </div>

      <div className="max-w-5xl mx-auto mt-10 space-y-6">
        <div className="max-w-xl space-y-3">
          <div className="w-3/4 h-9 rounded-xl skeleton-shimmer" />
          <div className="w-full h-4 rounded-lg skeleton-shimmer" />
          <div className="w-2/3 h-4 rounded-lg skeleton-shimmer" />
        </div>

        <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl glass-surface p-2">
          <div className="w-full h-full rounded-xl skeleton-shimmer" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="h-64 rounded-2xl glass-surface p-6 space-y-4">
            <div className="w-32 h-5 rounded-md skeleton-shimmer" />
            <div className="w-48 h-10 rounded-xl skeleton-shimmer" />
            <div className="w-full h-4 rounded-md skeleton-shimmer" />
            <div className="w-full h-11 rounded-xl skeleton-shimmer mt-6" />
          </div>
          <div className="h-64 rounded-2xl glass-surface p-6 space-y-4">
            <div className="w-36 h-5 rounded-md skeleton-shimmer" />
            <div className="w-full h-4 rounded-md skeleton-shimmer" />
            <div className="w-3/4 h-4 rounded-md skeleton-shimmer" />
            <div className="w-full h-11 rounded-xl skeleton-shimmer mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
