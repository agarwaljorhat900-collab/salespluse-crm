import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-xl bg-neutral-200/70 dark:bg-neutral-800 ${className}`}
  />
);

export const DashboardSkeleton: React.FC = () => (
  <div className="space-y-6" aria-busy="true" aria-label="Loading workspace">
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-4 w-72" />
      </div>
      <Skeleton className="h-10 w-36 rounded-full" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="rounded-3xl border border-neutral-200/80 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900"
        >
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="mt-4 h-7 w-28" />
          <Skeleton className="mt-2 h-3 w-20" />
        </div>
      ))}
    </div>

    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 lg:col-span-7 dark:border-neutral-800 dark:bg-neutral-900">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-4 h-60 w-full rounded-2xl" />
      </div>
      <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 lg:col-span-5 dark:border-neutral-800 dark:bg-neutral-900">
        <Skeleton className="h-5 w-36" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  </div>
);
