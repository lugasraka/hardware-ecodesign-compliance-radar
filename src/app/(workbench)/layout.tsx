import { AppShell } from "@/components/app-shell";
import { DecisionOutcomesProvider } from "@/components/decision-outcomes-provider";

export default function WorkbenchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DecisionOutcomesProvider>
      <AppShell>{children}</AppShell>
    </DecisionOutcomesProvider>
  );
}
