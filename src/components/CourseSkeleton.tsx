export default function CourseSkeleton() {
  // We render 3-4 skeleton cards to match the expected seed rows
  return (
    <>
      {[1, 2, 3, 4].map((i) => (
        <article
          key={i}
          className="lg:col-span-1 md:col-span-1 col-span-1 rounded-3xl border border-card-border/55 bg-card/25 p-6 relative overflow-hidden flex flex-col justify-between min-h-[190px] animate-pulse"
        >
          {/* Top Row: Icon Skeleton */}
          <div className="flex items-center justify-between mb-6">
            <div className="w-11 h-11 bg-zinc-900 border border-card-border/40 rounded-2xl" />
            <div className="w-14 h-5 bg-zinc-900 border border-card-border/40 rounded-full" />
          </div>

          {/* Title Skeleton */}
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-zinc-900 rounded-md w-11/12" />
            <div className="h-4 bg-zinc-900 rounded-md w-2/3" />
          </div>

          {/* Progress Skeleton */}
          <div className="mt-auto">
            <div className="flex justify-between items-baseline mb-2">
              <div className="h-2.5 bg-zinc-900 rounded-md w-1/3" />
              <div className="h-3 bg-zinc-900 rounded-md w-8" />
            </div>
            <div className="w-full h-1.5 bg-zinc-900 border border-card-border/20 rounded-full" />
          </div>
        </article>
      ))}
    </>
  );
}
