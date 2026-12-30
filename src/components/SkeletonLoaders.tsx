import React, { useEffect } from 'react';

function ShimmerBlock({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-md bg-[#2a2f37]/80 motion-safe:animate-pulse ${className}`}
    />
  );
}

export interface SectionSkeletonProps {
  section?: string;
  onPendingChange?: (pending: boolean) => void;
}

/**
 * Section-aware shimmer skeleton fallback displayed during lazy route/chunk
 * loading so transitions feel immediate and layout-stable without jarring jumps.
 */
export const SectionSkeletonFallback = React.memo(function SectionSkeletonFallback({
  section = 'portfolio',
  onPendingChange,
}: SectionSkeletonProps) {
  useEffect(() => {
    onPendingChange?.(true);
    return () => onPendingChange?.(false);
  }, [onPendingChange]);

  const isPosterGrid = section === 'filmography';
  const isOverviews = section === 'overviews';
  const isContact = section === 'contact';
  const isPhoto = section === 'mobile-photography';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      data-testid={`section-skeleton-${section}`}
      className="min-h-[60vh] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24"
    >
      <span className="sr-only">Loading content…</span>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {isContact ? (
          <div className="mx-auto max-w-xl space-y-5">
            <ShimmerBlock className="mx-auto h-3 w-28" />
            <ShimmerBlock className="mx-auto h-9 w-64" />
            <ShimmerBlock className="h-12 w-full rounded-xl" />
            <ShimmerBlock className="h-12 w-full rounded-xl" />
            <ShimmerBlock className="h-32 w-full rounded-xl" />
            <ShimmerBlock className="h-12 w-full rounded-xl bg-[#ba956e]/30" />
            <div className="flex justify-center gap-2 pt-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <ShimmerBlock key={i} className="h-9 w-9 rounded-lg sm:h-12 sm:w-12 sm:rounded-xl" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
              <div className="flex gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <ShimmerBlock key={i} className="h-9 w-24 rounded-lg" />
                ))}
              </div>
              <ShimmerBlock className="h-9 w-40 rounded-lg" />
            </div>

            {isOverviews ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-6 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-[#2f343b] bg-[#1c1f23] p-3"
                  >
                    <ShimmerBlock className="aspect-[4/3] w-full rounded-lg" />
                    <ShimmerBlock className="mt-3 h-5 w-3/4" />
                    <ShimmerBlock className="mt-2 h-3 w-1/2" />
                    <ShimmerBlock className="mt-3 h-3 w-full" />
                  </div>
                ))}
              </div>
            ) : isPosterGrid ? (
              <>
                <ShimmerBlock className="mb-6 h-24 w-full rounded-xl" />
                <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="overflow-hidden rounded-xl border border-[#2f343b] bg-[#1c1f23]"
                    >
                      <ShimmerBlock className="aspect-[252/352] w-full rounded-none" />
                      <div className="space-y-2 p-3 sm:p-4">
                        <ShimmerBlock className="h-2.5 w-2/3" />
                        <ShimmerBlock className="h-4 w-4/5" />
                        <ShimmerBlock className="h-2.5 w-1/2" />
                        <ShimmerBlock className="h-2.5 w-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : isPhoto ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-[#2f343b] bg-[#1c1f23]"
                  >
                    <ShimmerBlock className="aspect-[4/3] w-full rounded-none" />
                    <div className="space-y-2 p-3">
                      <ShimmerBlock className="h-4 w-2/3" />
                      <ShimmerBlock className="h-3 w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-[#2f343b] bg-[#1c1f23]"
                  >
                    <ShimmerBlock className="aspect-video w-full rounded-none" />
                    <div className="space-y-2 p-4">
                      <ShimmerBlock className="h-3 w-1/3" />
                      <ShimmerBlock className="h-5 w-3/4" />
                      <ShimmerBlock className="h-3 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});
