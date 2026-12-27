import Link from "next/link";
import type { ReactNode } from "react";
import {
  CheckCircle2,
  CircleDashed,
  Clock3,
  FileWarning,
  MinusCircle,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import type {
  EvidenceStatus,
  MarketCode,
  OverallStatus,
  ProgramStatus,
  Severity,
} from "@/domain/types";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: ReactNode;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-6 border-b border-rule pb-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex min-w-0 gap-6">
          {eyebrow ? (
            <div className="hidden w-[124px] shrink-0 pt-2 font-mono text-[11px] uppercase leading-[1.55] tracking-[0.04em] text-muted lg:block">
              {eyebrow}
            </div>
          ) : null}
          <div className="min-w-0">
            <h1 className="text-title font-extrabold tracking-[-0.035em] text-ink">
              {title}
            </h1>
            {description ? (
              <p className="mt-2.5 max-w-[36rem] text-lead leading-6 text-ink-soft">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
  tour,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  tour?: string;
}) {
  return (
    <section data-tour={tour} className={cn("card overflow-hidden", className)}>
      {title || action ? (
        <div className="flex flex-col gap-2 border-b border-rule px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {title ? (
              <h2 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.13em] text-ink">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-1 text-secondary leading-5 text-muted">{description}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

export function StatBand({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col border-b border-t-[1.5px] border-b-rule border-t-ink sm:flex-row",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  unit,
  detail,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  detail?: string;
  tone?: "default" | "danger" | "warning" | "success" | "info";
}) {
  const toneClass = {
    default: "text-ink",
    danger: "text-red-700",
    warning: "text-amber-700",
    success: "text-emerald-700",
    info: "text-indigo",
  }[tone];

  return (
    <div className="flex-1 border-b border-rule py-3 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
      <p className="label">{label}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span
          className={cn("text-kpi font-extrabold tracking-[-0.03em] tabular", toneClass)}
        >
          {value}
        </span>
        {unit ? <span className="text-secondary text-muted">{unit}</span> : null}
      </p>
      {detail ? <p className="mt-0.5 text-secondary text-muted">{detail}</p> : null}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  detail,
  tone = "default",
  href,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  tone?: "default" | "danger" | "warning" | "success" | "info";
  href?: string;
}) {
  const toneClass = {
    default: "text-ink",
    danger: "text-red-700",
    warning: "text-amber-700",
    success: "text-emerald-700",
    info: "text-indigo",
  }[tone];

  const content = (
    <div className="h-full border-t-[1.5px] border-ink bg-surface px-3 pb-3 pt-2.5 transition-colors hover:bg-zinc-50">
      <p className="label">{label}</p>
      <p className={cn("mt-1 text-kpi font-extrabold tracking-[-0.03em] tabular", toneClass)}>
        {value}
      </p>
      {detail ? <p className="mt-0.5 text-secondary leading-5 text-muted">{detail}</p> : null}
    </div>
  );

  return href ? (
    <Link href={href} className="block h-full">
      {content}
    </Link>
  ) : (
    content
  );
}

const statusStyles: Record<
  OverallStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  non_compliant: {
    label: "Non-compliant",
    className: "border-red-600 bg-red-600 text-surface",
    icon: ShieldAlert,
  },
  at_risk: {
    label: "At risk",
    className: "border-amber-400 bg-amber-400 text-ink",
    icon: TriangleAlert,
  },
  compliant: {
    label: "Compliant",
    className: "border-emerald-700 bg-emerald-700 text-surface",
    icon: CheckCircle2,
  },
  not_applicable: {
    label: "Not applicable",
    className: "border-zinc-300 bg-transparent text-muted",
    icon: MinusCircle,
  },
  unknown: {
    label: "Unknown",
    className: "border-violet-600 bg-violet-600 text-surface",
    icon: CircleDashed,
  },
};

const statusShortLabel: Record<OverallStatus, string> = {
  non_compliant: "Fail",
  at_risk: "Risk",
  compliant: "Pass",
  not_applicable: "N/A",
  unknown: "?",
};

export function StatusPill({
  status,
  compact = false,
}: {
  status: OverallStatus;
  compact?: boolean;
}) {
  const config = statusStyles[status];
  const Icon = config.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap",
        config.className,
      )}
    >
      <Icon size={11} strokeWidth={2.2} />
      {compact ? statusShortLabel[status] : config.label}
    </span>
  );
}

const programStyles: Record<
  ProgramStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  on_track: {
    label: "On track",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2,
  },
  monitor: {
    label: "Monitor",
    className: "border-blue-200 bg-blue-50 text-blue-800",
    icon: Clock3,
  },
  act_now: {
    label: "Act now",
    className: "border-amber-300 bg-amber-100 text-amber-900",
    icon: TriangleAlert,
  },
  late: {
    label: "Late",
    className: "border-red-600 bg-red-600 text-surface",
    icon: ShieldAlert,
  },
  not_applicable: {
    label: "—",
    className: "border-zinc-300 bg-transparent text-muted",
    icon: MinusCircle,
  },
};

export function ProgramPill({ status }: { status: ProgramStatus }) {
  const config = programStyles[status];
  const Icon = config.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap",
        config.className,
      )}
    >
      <Icon size={11} strokeWidth={2.2} />
      {config.label}
    </span>
  );
}

const evidenceStyles: Record<EvidenceStatus, { label: string; className: string }> = {
  sufficient: {
    label: "Evidence ready",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  partial: {
    label: "Evidence partial",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
  missing: {
    label: "Evidence missing",
    className: "border-red-200 bg-red-50 text-red-800",
  },
  expired: {
    label: "Evidence expired",
    className: "border-red-200 bg-red-50 text-red-800",
  },
};

export function EvidencePill({ status }: { status: EvidenceStatus }) {
  const config = evidenceStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap",
        config.className,
      )}
    >
      <FileWarning size={11} strokeWidth={2.2} />
      {config.label}
    </span>
  );
}

const severityStyles: Record<Severity, { label: string; className: string }> = {
  market_access: {
    label: "Market access",
    className: "border-red-200 bg-red-50 text-red-800",
  },
  labeling_penalty: {
    label: "Labeling",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
  monitoring: {
    label: "Monitoring",
    className: "border-zinc-300 bg-transparent text-muted",
  },
};

export function SeverityPill({ severity }: { severity: Severity }) {
  const config = severityStyles[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap",
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}

export function MarketBadge({ market }: { market: MarketCode }) {
  return (
    <span className="inline-flex rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft">
      {market}
    </span>
  );
}

export function CoverageBar({
  value,
  label,
  detail,
}: {
  value: number;
  label: string;
  detail?: string;
}) {
  const percent = Math.round(Math.max(0, Math.min(1, value)) * 100);
  const tone =
    percent >= 90
      ? "bg-emerald-600"
      : percent >= 70
        ? "bg-indigo"
        : percent >= 50
          ? "bg-amber-400"
          : "bg-red-600";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-body font-medium text-ink-soft">{label}</span>
        <span className="font-mono text-secondary text-muted tabular">{percent}%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-[1px] bg-zinc-100">
        <div className={cn("h-full", tone)} style={{ width: `${percent}%` }} />
      </div>
      {detail ? <p className="mt-1 text-secondary text-muted">{detail}</p> : null}
    </div>
  );
}

export function Legend({
  items,
}: {
  items: { label: string; className: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-secondary text-muted">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <span className={cn("h-2 w-2 rounded-[1px]", item.className)} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-[3px] border border-dashed border-zinc-300 bg-paper px-4 py-8 text-center">
      <p className="text-body font-medium text-ink-soft">{title}</p>
      {description ? (
        <p className="mx-auto mt-1 max-w-md text-body leading-5 text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
