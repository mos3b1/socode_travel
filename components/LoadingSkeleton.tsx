interface LoadingSkeletonProps {
  count?: number;
  mode?: "cards" | "detail" | "lines";
}

export function LoadingSkeleton({ count = 6, mode = "cards" }: LoadingSkeletonProps) {
  if (mode === "detail") {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-72 rounded-2xl bg-neutral-200" />
        <div className="h-8 w-1/2 rounded bg-neutral-200" />
        <div className="h-4 w-full rounded bg-neutral-200" />
        <div className="h-4 w-5/6 rounded bg-neutral-200" />
        <div className="h-4 w-2/3 rounded bg-neutral-200" />
      </div>
    );
  }

  if (mode === "lines") {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="h-4 w-full rounded bg-neutral-200" />
        <div className="h-4 w-5/6 rounded bg-neutral-200" />
        <div className="h-4 w-3/4 rounded bg-neutral-200" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="h-44 animate-pulse bg-neutral-200" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-2/3 animate-pulse rounded bg-neutral-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-neutral-200" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-neutral-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
