import { cn } from "@/lib/utils";

/** Pulsing placeholder block for loading states — data-heavy pages only. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-stone-200/70", className)} />;
}
