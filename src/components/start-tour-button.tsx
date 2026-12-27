"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTour } from "@/components/tour-provider";

export function StartTourButton({
  compact = false,
  className,
  step,
  label,
}: {
  compact?: boolean;
  className?: string;
  step?: number;
  label?: string;
}) {
  const tour = useTour();
  return (
    <button
      type="button"
      onClick={() => tour.start(step)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[3px] border border-ink/30 bg-transparent font-medium text-ink transition-colors hover:border-ink hover:bg-surface",
        compact ? "px-2.5 py-1.5 text-secondary" : "px-3 py-2 text-body",
        className,
      )}
    >
      <Play size={compact ? 10 : 12} />
      {label ?? (compact ? "Tour" : "Start tour")}
    </button>
  );
}
