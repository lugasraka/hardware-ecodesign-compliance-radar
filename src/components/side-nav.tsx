"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileText,
  History,
  Info,
  LayoutDashboard,
  Radar,
  ShieldAlert,
} from "lucide-react";
import { clauses } from "@/data/clauses";
import { instruments } from "@/data/instruments";
import { products } from "@/data/products";
import { DEMO_AS_OF, getPortfolioSummary } from "@/domain/engine";
import type { OverallStatus } from "@/domain/types";
import { cn } from "@/lib/utils";
import { StartTourButton } from "@/components/start-tour-button";

const primaryNav = [
  { href: "/portfolio/", label: "Portfolio", icon: LayoutDashboard },
  { href: "/risks/", label: "Risk register", icon: ShieldAlert },
  { href: "/pipeline/", label: "Regulatory pipeline", icon: Radar },
  { href: "/brief/phone-orbit-2028/", label: "Executive brief", icon: FileText },
];

const referenceNav = [
  { href: "/methodology/", label: "Methodology", icon: BookOpen },
  { href: "/changelog/", label: "Data changelog", icon: History },
  { href: "/about/", label: "About this demo", icon: Info },
];

const productStatus = new Map(
  getPortfolioSummary(products, clauses, instruments, DEMO_AS_OF).map((summary) => [
    summary.product.id,
    summary,
  ]),
);

const statusTone: Record<OverallStatus, string> = {
  non_compliant: "text-[#f4b4aa]",
  at_risk: "text-[#f2cf8b]",
  compliant: "text-[#9fd6bd]",
  unknown: "text-[#c7c3ef]",
  not_applicable: "text-[#8fa2cc]",
};

function statusLabel(status: OverallStatus, blockers: number): string {
  if (status === "non_compliant") return `Fail · ${blockers}`;
  if (status === "at_risk") return "At risk";
  if (status === "compliant") return "Pass";
  if (status === "unknown") return "Unknown";
  return "N/A";
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  const base = href.replace(/\/$/, "");
  return pathname === base || pathname.startsWith(`${base}/`);
}

function NavItem({
  href,
  label,
  icon: Icon,
  pathname,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  pathname: string;
}) {
  const active = isActive(pathname, href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 border-l-[3px] px-2.5 py-2 text-body transition-colors",
        active
          ? "border-gold bg-white/10 font-semibold text-white"
          : "border-transparent text-[#c9d3ea] hover:bg-white/5 hover:text-white",
      )}
    >
      <Icon
        size={15}
        strokeWidth={1.8}
        className={active ? "text-gold" : "text-[#9fb0d6]"}
      />
      <span>{label}</span>
    </Link>
  );
}

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="on-indigo no-print sticky top-0 hidden h-screen w-[232px] shrink-0 flex-col bg-indigo text-[#e7ebf6] lg:flex">
      <div className="border-b border-white/15 px-4 pb-4 pt-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-[1.5px] border-gold text-gold">
            <Radar size={17} strokeWidth={1.9} />
          </span>
          <span className="leading-tight">
            <span className="block text-[15.5px] font-bold tracking-[-0.01em] text-white">
              Ecodesign Radar
            </span>
            <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.08em] text-[#9fb0d6]">
              Compliance workbench
            </span>
          </span>
        </Link>
        <p className="mt-3 text-[11.5px] leading-[1.45] text-[#b9c5e2]">
          Global ecodesign law, translated into NPI gate decisions.
        </p>
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-2 py-4">
        <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8fa2cc]">
          Workspace
        </p>
        <div className="space-y-0.5">
          {primaryNav.map((item) => (
            <NavItem key={item.href} {...item} pathname={pathname} />
          ))}
        </div>

        <p className="px-2 pb-1.5 pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8fa2cc]">
          Products · {products.length}
        </p>
        <div className="space-y-0.5">
          {products.map((product) => {
            const href = `/products/${product.id}/`;
            const active = pathname.startsWith(`/products/${product.id}`);
            const summary = productStatus.get(product.id);
            return (
              <Link
                key={product.id}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-2 border-l-[3px] px-2.5 py-1.5 text-[12.5px] transition-colors",
                  active
                    ? "border-gold bg-white/10 font-semibold text-white"
                    : "border-transparent text-[#c9d3ea] hover:bg-white/5 hover:text-white",
                )}
              >
                <span className="truncate">{product.shortName}</span>
                {summary ? (
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[11px] uppercase tracking-[0.02em]",
                      statusTone[summary.overall],
                    )}
                  >
                    {statusLabel(summary.overall, summary.blockers)}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>

        <p className="px-2 pb-1.5 pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8fa2cc]">
          Reference
        </p>
        <div className="space-y-0.5">
          {referenceNav.map((item) => (
            <NavItem key={item.href} {...item} pathname={pathname} />
          ))}
        </div>
      </nav>

      <div className="border-t border-white/15 px-4 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#9fb0d6]">
          Snapshot · 20 Nov 2026
        </p>
        <p className="mt-1 text-[11px] leading-[1.5] text-[#a9b7d8]">
          Next source check 27 Nov 2026. Illustrative data. Not legal advice.
        </p>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="on-indigo no-print bg-indigo px-4 pb-3 pt-3 text-[#e7ebf6] lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center border-[1.5px] border-gold text-gold">
            <Radar size={15} strokeWidth={1.9} />
          </span>
          <span className="text-body font-bold tracking-tight text-white">
            Ecodesign Radar
          </span>
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9fb0d6]">
          As of 20 Nov 2026
        </span>
      </div>
      <nav aria-label="Primary" className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
        {primaryNav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-[3px] border px-3 py-1 text-secondary font-medium",
                active
                  ? "border-gold bg-gold/15 text-white"
                  : "border-white/20 text-[#c9d3ea]",
              )}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/methodology/"
          className="whitespace-nowrap rounded-[3px] border border-white/20 px-3 py-1 text-secondary font-medium text-[#c9d3ea]"
        >
          Methodology
        </Link>
        <Link
          href="/changelog/"
          className="whitespace-nowrap rounded-[3px] border border-white/20 px-3 py-1 text-secondary font-medium text-[#c9d3ea]"
        >
          Changelog
        </Link>
        <StartTourButton compact />
      </nav>
    </div>
  );
}
