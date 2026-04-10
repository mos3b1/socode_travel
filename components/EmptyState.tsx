import { Compass, MapPinned, Mountain } from "lucide-react";

interface EmptyStateProps {
  title: string;
  message: string;
  action?: React.ReactNode;
  icon?: "mountain" | "compass" | "map";
}

export function EmptyState({ title, message, action, icon = "mountain" }: EmptyStateProps) {
  const Icon = icon === "compass" ? Compass : icon === "map" ? MapPinned : Mountain;

  return (
    <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center md:p-10">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#f2ffc9]">
        <Icon className="h-7 w-7 text-[#2f4a1e]" />
      </div>
      <h3 className="text-xl font-semibold text-[#1A3A2A]">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm text-neutral-600">{message}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
