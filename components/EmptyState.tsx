// ─── LoadingSkeleton ──────────────────────────────────────────────────────────

export function LoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden animate-pulse"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          {/* image placeholder */}
          <div className="h-44 bg-slate-100" />
          <div className="p-4 space-y-3">
            {/* title */}
            <div className="h-4 bg-slate-100 rounded-lg w-3/4" />
            {/* location */}
            <div className="h-3 bg-slate-100 rounded-lg w-1/2" />
            {/* desc lines */}
            <div className="space-y-2">
              <div className="h-3 bg-slate-100 rounded-lg w-full" />
              <div className="h-3 bg-slate-100 rounded-lg w-5/6" />
            </div>
            {/* footer */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div key={j} className="w-3 h-3 rounded-full bg-slate-100" />
                ))}
              </div>
              <div className="h-3 w-10 bg-slate-100 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────

import { Map, Search, Compass } from "lucide-react";

const ICONS = {
  map:     Map,
  search:  Search,
  compass: Compass,
} as const;

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: keyof typeof ICONS;
  action?: React.ReactNode;
}

export function EmptyState({
  title,
  message,
  icon = "map",
  action,
}: EmptyStateProps) {
  const Icon = ICONS[icon];
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-slate-400" />
      </div>
      <h3 className="text-base font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-6">
        {message}
      </p>
      {action}
    </div>
  );
}