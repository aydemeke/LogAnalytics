/**
 * Loading skeleton components.
 * Skeletons match the layout of the content they replace so
 * the page doesn't shift when data arrives.
 */

function SkeletonBlock({ className = '' }) {
  return (
    <div className={`animate-pulse rounded bg-slate-800 ${className}`} />
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-xl border-l-4 border-slate-700 bg-slate-800/70 px-5 py-4">
      <SkeletonBlock className="h-2.5 w-16 mb-3" />
      <SkeletonBlock className="h-8 w-12" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="rounded-xl border border-slate-700 overflow-hidden">
      <div className="bg-slate-800 px-4 py-3 flex gap-4">
        {['w-8', 'w-32', 'w-48', 'w-16', 'w-20', 'w-24'].map((w, i) => (
          <SkeletonBlock key={i} className={`h-3 ${w}`} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="bg-slate-900 border-t border-slate-700/60 px-4 py-3 flex gap-4 items-center">
          {['w-8', 'w-40', 'w-52', 'w-16', 'w-20', 'w-24'].map((w, j) => (
            <SkeletonBlock key={j} className={`h-3 ${w}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton({ height = 220 }) {
  return (
    <div
      className="w-full animate-pulse rounded-lg bg-slate-800 flex items-end justify-center gap-1 px-4 pb-4 pt-8"
      style={{ height }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-slate-700"
          style={{ height: `${20 + Math.random() * 60}%` }}
        />
      ))}
    </div>
  );
}

export function TimelineSkeleton({ rows = 6 }) {
  return (
    <div className="space-y-0">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 pb-5">
          <div className="flex flex-col items-center">
            <div className="mt-1 h-3 w-3 rounded-full bg-slate-700 animate-pulse" />
            {i < rows - 1 && <div className="w-px flex-1 bg-slate-800 mt-1" />}
          </div>
          <div className="flex-1 space-y-2 pt-0.5">
            <SkeletonBlock className="h-3.5 w-3/4" />
            <SkeletonBlock className="h-2.5 w-full" />
            <SkeletonBlock className="h-2 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
