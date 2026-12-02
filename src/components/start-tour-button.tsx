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
        "inline-flex items-center gap-1.5 rounded-md border border-blue-300 bg-white font-medium text-blue-800 hover:border-blue-400 hover:bg-blue-50",
        compact ? "px-2.5 py-1.5 text-secondary" : "px-3 py-2.5 text-body",
        className,
      )}
    >
      <Play size={compact ? 10 : 12} />
      {label ?? (compact ? "Tour" : "Start tour")}
    </button>
  );
}
