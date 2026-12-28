import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio review",
  description:
    "Which hardware products are blocked, which decisions are due, and where revenue is exposed across the portfolio.",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
