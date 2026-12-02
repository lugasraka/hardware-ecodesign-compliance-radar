"use client";

import { useMemo, useState } from "react";
import { BriefFull } from "@/components/brief-full";
import { BriefShell } from "@/components/brief-shell";
import { BriefSummary } from "@/components/brief-summary";
import { DecisionCapture } from "@/components/decision-capture";
import { DecisionMatrix } from "@/components/decision-matrix";
import { useDecisionOutcomes } from "@/components/decision-outcomes-provider";
import { StartTourButton } from "@/components/start-tour-button";
import { buildBriefMarkdown, type BriefData } from "@/domain/brief";
import { getOutcomeForDecision } from "@/domain/decision-outcomes";
import { scoreDecision } from "@/domain/engine";
import { applyActualScores } from "@/domain/scoring";
import type { DecisionCriterion } from "@/domain/types";

export function BriefView({ brief }: { brief: BriefData }) {
  const { outcomes } = useDecisionOutcomes();
  const outcome = getOutcomeForDecision(outcomes, brief.decision.id);
  const [criteria, setCriteria] = useState<DecisionCriterion[]>(brief.criteria);
  const [useActuals, setUseActuals] = useState(false);

  const effectiveDecision = useMemo(
    () => (useActuals ? applyActualScores(brief.decision) : brief.decision),
    [brief.decision, useActuals],
  );
  const scoredOptions = useMemo(
    () => scoreDecision(effectiveDecision, criteria),
    [effectiveDecision, criteria],
  );
  const effectiveBrief = useMemo(
    () => ({ ...brief, decision: effectiveDecision, criteria, scoredOptions }),
    [brief, effectiveDecision, criteria, scoredOptions],
  );
  const defaultRanks = useMemo(() => {
    const ranks = new Map<string, number>();
    scoreDecision(brief.decision, brief.criteria).forEach((scored, index) => {
      ranks.set(scored.option.id, index + 1);
    });
    return ranks;
  }, [brief]);

  const riskTitles = useMemo(
    () => Object.fromEntries(brief.topRisks.map((risk) => [risk.id, risk.title])),
    [brief.topRisks],
  );
  const markdown = useMemo(
    () => buildBriefMarkdown(effectiveBrief, outcome, riskTitles),
    [effectiveBrief, outcome, riskTitles],
  );

  return (
    <div>
      <div data-tour="brief-summary">
        <BriefShell
          productId={brief.product.id}
          productShortName={brief.product.shortName}
          markdown={markdown}
          summary={<BriefSummary brief={effectiveBrief} outcome={outcome} />}
          full={
            <BriefFull
              brief={effectiveBrief}
              outcome={outcome}
              matrix={
                <div>
                  <DecisionMatrix
                    brief={effectiveBrief}
                    defaultCriteria={brief.criteria}
                    onCriteriaChange={setCriteria}
                    useActuals={useActuals}
                    onUseActualsChange={setUseActuals}
                    defaultRanks={defaultRanks}
                  />
                  <div className="no-print mt-2 flex justify-end">
                    <StartTourButton compact step={5} label="Tour the scoring controls" />
                  </div>
                </div>
              }
            />
          }
        />
      </div>
      <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-secondary text-zinc-500">
          Recorded decisions stay in this browser and appear in copy and print output.
        </p>
        <StartTourButton compact step={6} label="Tour decision capture" />
      </div>
      <DecisionCapture brief={brief} outcome={outcome} />
      <BriefSummary brief={effectiveBrief} outcome={outcome} variant="print" />
    </div>
  );
}
