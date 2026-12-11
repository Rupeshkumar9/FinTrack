export function DashboardShellSkeleton({ isLight = true }) {
  return (
    <div
      className={`${
        isLight ? 'dashboard-light' : 'dark-theme-root'
      } flex flex-col md:flex-row min-h-screen`}
    >
      {/* Sidebar Skeleton */}
      <aside
        className={`hidden md:flex w-64 flex-col fixed inset-y-0 z-30 border-r ${
          isLight ? 'bg-white border-neutral-200' : 'bg-[#0f0f1a]/95 border-white/[0.07]'
        }`}
      >
        <div
          className={`p-6 border-b flex items-center gap-3 ${
            isLight ? 'border-neutral-200' : 'border-white/[0.07]'
          }`}
        >
          <div className="w-10 h-10 rounded-xl skeleton-dark shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="h-4 w-24 rounded skeleton-dark" />
            <div className="h-2.5 w-20 rounded skeleton-dark" />
          </div>
        </div>

        <div className="flex-1 p-4 space-y-2.5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="h-11 w-full rounded-xl skeleton-dark" />
          ))}
        </div>

        <div
          className={`p-4 border-t space-y-3 ${
            isLight ? 'border-neutral-200' : 'border-white/[0.07]'
          }`}
        >
          <div className="h-14 w-full rounded-xl skeleton-dark" />
          <div className="h-9 w-full rounded-xl skeleton-dark" />
        </div>
      </aside>

      {/* Main Content Skeleton */}
      <div className="flex-1 md:pl-64 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2.5">
            <div className="h-8 w-56 rounded-lg skeleton-dark" />
            <div className="h-4 w-72 rounded skeleton-dark" />
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-xl skeleton-dark" />
            <div className="h-10 w-32 rounded-xl skeleton-dark" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="stat-card-base space-y-3">
              <div className="h-3 w-24 rounded skeleton-dark" />
              <div className="h-8 w-32 rounded-lg skeleton-dark" />
              <div className="h-3 w-28 rounded skeleton-dark" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 glass-card p-6 h-96 skeleton-dark" />
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 glass-card p-5 h-72 skeleton-dark" />
              <div className="md:col-span-5 glass-card p-5 h-72 skeleton-dark" />
            </div>
            <div className="glass-card p-6 h-64 skeleton-dark" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function KpiValueSkeleton() {
  return (
    <div className="space-y-2.5 pt-1">
      <div className="h-8 w-32 rounded-lg skeleton-dark" />
      <div className="h-3 w-28 rounded skeleton-dark" />
    </div>
  );
}

export function BarChartSkeleton({ heightClass = 'h-56' }) {
  const heights = [45, 75, 58, 90, 66, 82];
  return (
    <div className={`${heightClass} flex flex-col justify-between pt-2`}>
      <div className="flex justify-center gap-4">
        <div className="h-3 w-16 rounded skeleton-dark" />
        <div className="h-3 w-16 rounded skeleton-dark" />
      </div>

      <div className="flex-1 flex items-end justify-around gap-3 px-4 pb-3 pt-4 border-b border-white/5">
        {heights.map((pct, idx) => (
          <div key={idx} className="flex items-end gap-1.5 h-full w-full justify-center">
            <div
              className="w-3 sm:w-4 rounded-t-md skeleton-dark"
              style={{ height: `${pct}%` }}
            />
            <div
              className="w-3 sm:w-4 rounded-t-md skeleton-dark"
              style={{ height: `${Math.max(25, pct - 22)}%` }}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-around pt-2 px-4">
        {heights.map((_, idx) => (
          <div key={idx} className="h-2.5 w-8 rounded skeleton-dark" />
        ))}
      </div>
    </div>
  );
}

export function DoughnutChartSkeleton() {
  return (
    <div className="h-56 w-full flex flex-col items-center justify-center gap-4">
      <div className="relative w-32 h-32 rounded-full skeleton-dark flex items-center justify-center">
        <div className="w-20 h-20 rounded-full doughnut-cutout" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <div className="h-2.5 w-14 rounded skeleton-dark" />
        <div className="h-2.5 w-16 rounded skeleton-dark" />
        <div className="h-2.5 w-12 rounded skeleton-dark" />
      </div>
    </div>
  );
}

export function TransactionListSkeleton({ count = 5, compact = false }) {
  return (
    <div className={compact ? 'space-y-2.5' : 'divide-y divide-white/5'}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className={
            compact
              ? 'flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/5'
              : 'p-4 sm:p-5 flex items-center justify-between'
          }
        >
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl skeleton-dark shrink-0" />
            <div className="space-y-2 flex-1 max-w-xs">
              <div className="h-3.5 w-40 max-w-full rounded skeleton-dark" />
              <div className="h-3 w-28 rounded skeleton-dark" />
            </div>
          </div>
          <div className="h-4 w-20 rounded skeleton-dark ml-4 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function BudgetListSkeleton({ count = 4 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/5 space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl skeleton-dark shrink-0" />
              <div className="space-y-2">
                <div className="h-3.5 w-28 rounded skeleton-dark" />
                <div className="h-3 w-36 rounded skeleton-dark" />
              </div>
            </div>
            <div className="space-y-1.5 flex flex-col items-end">
              <div className="h-4 w-10 rounded skeleton-dark" />
              <div className="h-2.5 w-20 rounded skeleton-dark" />
            </div>
          </div>
          <div className="w-full h-2.5 rounded-full skeleton-dark" />
        </div>
      ))}
    </div>
  );
}

export function CategoryBreakdownSkeleton({ count = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg skeleton-dark" />
              <div className="h-3.5 w-32 rounded skeleton-dark" />
            </div>
            <div className="h-4 w-20 rounded skeleton-dark" />
          </div>
          <div className="w-full h-1.5 rounded-full skeleton-dark" />
        </div>
      ))}
    </div>
  );
}

export function CategoryGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5"
        >
          <div className="w-6 h-6 rounded-md skeleton-dark shrink-0" />
          <div className="h-3 w-20 rounded skeleton-dark" />
        </div>
      ))}
    </div>
  );
}
