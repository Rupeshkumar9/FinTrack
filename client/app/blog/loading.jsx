import LandingHeader from '@/components/landing/LandingHeader';

export default function BlogLoading() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col">
      <LandingHeader />

      <main className="flex-1">
        {/* Masthead Skeleton */}
        <section className="pt-12 pb-10 px-4 sm:px-6 lg:px-8 border-b border-neutral-200 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl w-full space-y-4">
                <div className="h-7 w-36 rounded-full skeleton-light" />
                <div className="h-11 sm:h-12 w-full max-w-lg rounded-xl skeleton-light" />
                <div className="h-5 w-full max-w-md rounded-lg skeleton-light" />
              </div>

              <div className="w-full lg:w-80 h-11 rounded-lg skeleton-light shrink-0" />
            </div>

            {/* Category Filter Pills Skeleton */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {[52, 88, 92, 110, 76, 120].map((width, idx) => (
                <div
                  key={idx}
                  className="h-8 rounded-lg skeleton-light"
                  style={{ width: `${width}px` }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Content Skeleton */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
          {/* Lead Spotlight Card Skeleton */}
          <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="h-6 w-32 rounded-md skeleton-light" />
                <div className="h-4 w-20 rounded skeleton-light" />
                <div className="h-4 w-24 rounded skeleton-light" />
              </div>
              <div className="space-y-2.5">
                <div className="h-8 w-11/12 rounded-lg skeleton-light" />
                <div className="h-8 w-2/3 rounded-lg skeleton-light" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-full rounded skeleton-light" />
                <div className="h-4 w-4/5 rounded skeleton-light" />
              </div>
              <div className="pt-2">
                <div className="h-10 w-40 rounded-lg skeleton-light" />
              </div>
            </div>

            <div className="lg:col-span-4 bg-neutral-950 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="h-3.5 w-24 rounded skeleton-dark" />
                <div className="h-4 w-full rounded skeleton-dark" />
                <div className="h-4 w-5/6 rounded skeleton-dark" />
                <div className="h-4 w-3/4 rounded skeleton-dark" />
              </div>
              <div className="pt-6 border-t border-neutral-800">
                <div className="h-4 w-32 rounded skeleton-dark" />
              </div>
            </div>
          </div>

          {/* 3-Column Article Grid Skeleton (9 cards matching initial load) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-24 rounded-md skeleton-light" />
                    <div className="h-4 w-14 rounded skeleton-light" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 w-full rounded-lg skeleton-light" />
                    <div className="h-6 w-4/5 rounded-lg skeleton-light" />
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="h-3.5 w-full rounded skeleton-light" />
                    <div className="h-3.5 w-11/12 rounded skeleton-light" />
                    <div className="h-3.5 w-3/4 rounded skeleton-light" />
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div className="h-3.5 w-24 rounded skeleton-light" />
                  <div className="h-3.5 w-20 rounded skeleton-light" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
