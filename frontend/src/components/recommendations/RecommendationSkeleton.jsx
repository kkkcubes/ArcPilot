function RecommendationSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="h-6 w-40 rounded bg-slate-200" />

      <div className="mt-6 h-4 w-full rounded bg-slate-200" />

      <div className="mt-3 h-4 w-3/4 rounded bg-slate-200" />

      <div className="mt-6 h-2 rounded bg-slate-200" />

      <div className="mt-6 flex gap-3">

        <div className="h-10 w-24 rounded-xl bg-slate-200" />

        <div className="h-10 w-24 rounded-xl bg-slate-200" />

        <div className="h-10 w-24 rounded-xl bg-slate-200" />

      </div>

    </div>
  );
}

export default RecommendationSkeleton;