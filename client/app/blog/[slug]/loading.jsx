import LandingHeader from '@/components/landing/LandingHeader';

export default function BlogDetailLoading() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col">
      <LandingHeader />

      <main className="flex-1 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Back Link Skeleton */}
          <div className="h-5 w-32 rounded skeleton-light mb-8" />

          {/* Article Header Skeleton */}
          <div className="pb-8 border-b border-neutral-200 mb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-6 w-28 rounded-md skeleton-light" />
              <div className="h-4 w-20 rounded skeleton-light" />
              <div className="h-4 w-24 rounded skeleton-light" />
            </div>

            <div className="space-y-3">
              <div className="h-10 w-full rounded-xl skeleton-light" />
              <div className="h-10 w-3/4 rounded-xl skeleton-light" />
            </div>

            <div className="space-y-2 pt-1">
              <div className="h-5 w-full rounded skeleton-light" />
              <div className="h-5 w-5/6 rounded skeleton-light" />
            </div>
          </div>

          {/* Article Body Paragraphs Skeleton */}
          <div className="space-y-6">
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded skeleton-light" />
              <div className="h-4 w-full rounded skeleton-light" />
              <div className="h-4 w-4/5 rounded skeleton-light" />
            </div>

            <div className="h-7 w-64 rounded-lg skeleton-light pt-2" />

            <div className="space-y-2.5">
              <div className="h-4 w-full rounded skeleton-light" />
              <div className="h-4 w-11/12 rounded skeleton-light" />
              <div className="h-4 w-full rounded skeleton-light" />
              <div className="h-4 w-3/5 rounded skeleton-light" />
            </div>

            <div className="h-7 w-56 rounded-lg skeleton-light pt-2" />

            <div className="space-y-2.5">
              <div className="h-4 w-full rounded skeleton-light" />
              <div className="h-4 w-5/6 rounded skeleton-light" />
              <div className="h-4 w-2/3 rounded skeleton-light" />
            </div>
          </div>
        </div>

        {/* Related Articles Skeleton */}
        <section className="max-w-5xl mx-auto mt-16 pt-12 border-t border-neutral-200">
          <div className="flex items-center justify-between mb-6">
            <div className="h-6 w-52 rounded-lg skeleton-light" />
            <div className="h-4 w-20 rounded skeleton-light" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-neutral-200 space-y-3"
              >
                <div className="h-5 w-24 rounded skeleton-light" />
                <div className="h-5 w-full rounded skeleton-light" />
                <div className="h-4 w-4/5 rounded skeleton-light" />
                <div className="h-3.5 w-32 rounded skeleton-light pt-2" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
