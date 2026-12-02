"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TourStep {
  title: string;
  body: string;
  href: string;
  anchor?: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    title: "Start with the portfolio",
    body: "Red means a product cannot be sold as-is in at least one market. Start with the decisions that are due.",
    href: "/",
    anchor: "portfolio-due",
  },
  {
    title: "Open the hero product",
    body: "The 2028 flagship has one market-access blocker: Article 11 battery removability. The decision panel shows the next executive call.",
    href: "/products/phone-orbit-2028/",
    anchor: "product-decision",
  },
  {
    title: "Read the clock",
    body: "The decision is due 17 February 2027. The EVT gate is 15 September 2027. The app computes this backward from qualification lead time.",
    href: "/products/phone-orbit-2028/#schedule",
    anchor: "product-schedule",
  },
  {
    title: "Test the what-if",
    body: "Open Customize and switch the battery to user-removable. Article 11 flips live, while the evidence gap stays visible.",
    href: "/products/phone-orbit-2028/#customize",
    anchor: "product-customize",
  },
  {
    title: "Take the brief",
    body: "The summary shows the ask, the weighted options, the recommendation, and what would change it. The full brief adds the legal detail.",
    href: "/brief/phone-orbit-2028/",
    anchor: "brief-summary",
  },
  {
    title: "Tune the decision",
    body: "In the full brief, move a weight slider to re-rank the options. Cost and schedule actuals are opt-in, so the curated recommendation does not change silently.",
    href: "/brief/phone-orbit-2028/#full",
    anchor: "decision-matrix",
  },
  {
    title: "Record the decision",
    body: "Choose an option, record the rationale, and accept a risk for a low-confidence path. The record stays in this browser and appears in copy and print.",
    href: "/brief/phone-orbit-2028/#full",
    anchor: "decision-capture",
  },
  {
    title: "See it in the portfolio",
    body: "A recorded decision leaves the due count and appears in the decision log with the chosen option, owner, and date.",
    href: "/",
    anchor: "decision-log",
  },
  {
    title: "Product view follows",
    body: "The product panel now shows the recorded outcome instead of an open recommendation. You can still open the brief to revise it.",
    href: "/products/phone-orbit-2028/",
    anchor: "product-decision",
  },
];

interface TourContextValue {
  active: boolean;
  step: number;
  steps: TourStep[];
  start: (index?: number) => void;
  next: () => void;
  back: () => void;
  skip: () => void;
  goTo: (index: number) => void;
}

const TourContext = createContext<TourContextValue | null>(null);

export function TourProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(TOUR_STEPS.length - 1, index));
      setStep(nextIndex);
      const href = TOUR_STEPS[nextIndex].href;

      if (typeof window !== "undefined") {
        const target = new URL(href, window.location.origin);
        if (target.pathname === window.location.pathname && target.hash) {
          window.location.hash = target.hash;
          return;
        }
      }

      router.push(href);
    },
    [router],
  );

  const start = useCallback(
    (index?: number) => {
      const nextIndex =
        typeof index === "number"
          ? Math.max(0, Math.min(TOUR_STEPS.length - 1, index))
          : 0;
      setActive(true);
      setStep(nextIndex);
      router.push(TOUR_STEPS[nextIndex].href);
    },
    [router],
  );

  const next = useCallback(() => {
    if (step >= TOUR_STEPS.length - 1) {
      setActive(false);
      return;
    }
    goTo(step + 1);
  }, [goTo, step]);

  const back = useCallback(() => {
    if (step === 0) return;
    goTo(step - 1);
  }, [goTo, step]);

  const skip = useCallback(() => setActive(false), []);

  const value = useMemo(
    () => ({ active, step, steps: TOUR_STEPS, start, next, back, skip, goTo }),
    [active, step, start, next, back, skip, goTo],
  );

  return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

export function useTour(): TourContextValue {
  const context = useContext(TourContext);
  if (!context) {
    throw new Error("useTour must be used inside TourProvider");
  }
  return context;
}

export function TourBar() {
  const tour = useTour();
  const pathname = usePathname();
  const current = tour.steps[tour.step];
  const anchor = current?.anchor;

  useEffect(() => {
    if (!tour.active || !anchor) return;

    let frame = 0;
    let attempts = 0;
    let highlighted: Element | null = null;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      const target = document.querySelector(`[data-tour="${anchor}"]`);
      if (target) {
        highlighted = target;
        if (typeof target.scrollIntoView === "function") {
          target.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "center",
          });
        }
        target.setAttribute("data-tour-active", "true");
        return;
      }
      attempts += 1;
      if (attempts < 30) frame = requestAnimationFrame(apply);
    };

    apply();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      highlighted?.removeAttribute("data-tour-active");
    };
  }, [tour.active, tour.step, anchor, pathname]);

  const { active, skip, next, back } = tour;
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        typeof target.closest === "function" &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      if (event.key === "Escape") skip();
      else if (event.key === "ArrowRight") next();
      else if (event.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, skip, next, back]);

  if (!tour.active || !current) return null;

  const isLast = tour.step === tour.steps.length - 1;

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-50 p-3">
      <div
        role="region"
        aria-label="Guided tour"
        aria-live="polite"
        className="mx-auto max-w-3xl rounded-lg border border-blue-200 bg-white p-4 shadow-xl"
      >
        <div className="flex items-start gap-3">
          <span className="inline-flex h-6 shrink-0 items-center rounded-full bg-blue-700 px-2 font-mono text-secondary font-semibold text-white">
            {tour.step + 1}/{tour.steps.length}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-body font-semibold text-zinc-950">{current.title}</p>
            <p className="mt-0.5 text-body leading-5 text-zinc-600">{current.body}</p>
            <p className="mt-1 text-eyebrow text-zinc-500">
              Use ← → to move and Esc to exit.
            </p>
          </div>
          <button
            type="button"
            onClick={tour.skip}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700"
            aria-label="Skip tour"
          >
            <X size={14} />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-zinc-100 pt-2">
          <button
            type="button"
            onClick={tour.back}
            disabled={tour.step === 0}
            className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-body font-medium text-zinc-600 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={12} />
            Back
          </button>
          <div className="flex items-center gap-1">
            {tour.steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => tour.goTo(index)}
                aria-label={`Go to tour step ${index + 1}`}
                className={cn(
                  "m-1.5 h-2 w-2 rounded-full",
                  index === tour.step ? "bg-blue-700" : "bg-zinc-300 hover:bg-zinc-400",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={tour.next}
            className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-4 py-1.5 text-body font-medium text-white hover:bg-blue-800"
          >
            {isLast ? "Finish" : "Next"}
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
