"use client";

import { Play } from "lucide-react";
import { useTour } from "@/components/tour-provider";

export function CoverTourButton() {
  const tour = useTour();
  return (
    <button
      type="button"
      onClick={() => tour.start(0)}
      className="inline-flex items-center gap-2 rounded-[3px] border border-white/50 px-4 py-3 text-body font-semibold text-white transition-colors hover:border-gold hover:text-gold"
    >
      <Play size={13} />
      Start the guided tour
    </button>
  );
}
