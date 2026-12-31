import { CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { ExpressionRenderer } from '@/components/operators/ExpressionRenderer';
import { EquivalenceSymbol } from '@/components/operators/OperatorSymbols';
import type { MatchInfo } from '@/workers/transitionVerificationWorker';

const EXPR_SIZE_SM = 17;

export function MatchInfoDisplay({
  matchInfo,
  expanded,
  onToggle,
}: {
  matchInfo: MatchInfo;
  expanded: boolean;
  onToggle: () => void;
}) {
  const startNodeDesc =
    matchInfo.description ??
    (matchInfo.startPosition != null
      ? `character position ${matchInfo.startPosition}`
      : matchInfo.side
        ? `${matchInfo.side} side`
        : null);
  const nodeMapEntries = matchInfo.nodeMap ? Object.entries(matchInfo.nodeMap) : [];
  const originalPattern = `${matchInfo.ruleLeft ?? ','} ⇔ ${matchInfo.ruleRight ?? ','}`;
  const instantiatedLeft = matchInfo.instantiatedPatternLeft;
  const instantiatedRight = matchInfo.instantiatedPatternRight;
  const hasTcInstantiation =
    (instantiatedLeft != null || instantiatedRight != null) &&
    (instantiatedLeft !== matchInfo.ruleLeft || instantiatedRight !== matchInfo.ruleRight);
  return (
    <div className="border border-green-200 dark:border-green-800 rounded-md bg-green-500/5 dark:bg-green-950/30 p-2 text-xs">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="flex items-center gap-2 w-full text-left hover:bg-green-500/10 rounded px-1 py-0.5 -mx-1 -my-0.5"
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400 shrink-0" />
        <span className="font-medium text-green-700 dark:text-green-300 shrink-0">
          Check passed{matchInfo.chain && matchInfo.chain.length > 1 ? ` (${matchInfo.chain.length} steps)` : ''}
        </span>
        {(matchInfo.ruleLeft != null || matchInfo.ruleRight != null) && (
          <span className="text-muted-foreground font-mono text-[11px] truncate flex-1 min-w-0 inline-flex items-center gap-0.5">
            <ExpressionRenderer expression={matchInfo.ruleLeft ?? ','} size={EXPR_SIZE_SM} />
            <EquivalenceSymbol size={EXPR_SIZE_SM} className="shrink-0" />
            <ExpressionRenderer expression={matchInfo.ruleRight ?? ','} size={EXPR_SIZE_SM} />
          </span>
        )}
        <span className="text-muted-foreground shrink-0">
          {expanded ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronRight className="w-3 h-3 inline" />}
        </span>
      </button>
      {expanded && (
        <div className="mt-2 space-y-3 pl-5">
          <div>
            <span className="font-medium text-foreground/80">Rule id: </span>
            <span className="font-mono text-muted-foreground">{matchInfo.matchedRuleId}</span>
          </div>
          {matchInfo.inferenceRuleName && (
            <div>
              <span className="font-medium text-foreground/80">Inference rule: </span>
              <span className="text-muted-foreground">{matchInfo.inferenceRuleName}</span>
            </div>
          )}
          {(matchInfo.ruleLeft != null || matchInfo.ruleRight != null) && (
            <div>
              <div className="font-medium text-foreground/80 mb-1">Pattern rule (before \Tc substitution):</div>
              <div className="text-muted-foreground text-[11px] break-all inline-flex items-center gap-0.5 flex-wrap">
                <ExpressionRenderer expression={matchInfo.ruleLeft ?? ','} size={EXPR_SIZE_SM} />
                <EquivalenceSymbol size={EXPR_SIZE_SM} className="shrink-0" />
                <ExpressionRenderer expression={matchInfo.ruleRight ?? ','} size={EXPR_SIZE_SM} />
              </div>
              <div className="font-mono text-muted-foreground text-[11px] break-all mt-1">{originalPattern}</div>
            </div>
          )}
          {hasTcInstantiation && (
            <div>
              <div className="font-medium text-foreground/80 mb-1">Pattern after \Tc substitution:</div>
              <div className="text-muted-foreground text-[11px] break-all inline-flex items-center gap-0.5 flex-wrap">
                <ExpressionRenderer expression={instantiatedLeft ?? matchInfo.ruleLeft ?? ','} size={EXPR_SIZE_SM} />
                <EquivalenceSymbol size={EXPR_SIZE_SM} className="shrink-0" />
                <ExpressionRenderer expression={instantiatedRight ?? matchInfo.ruleRight ?? ','} size={EXPR_SIZE_SM} />
              </div>
            </div>
          )}
          {matchInfo.chain && matchInfo.chain.length > 1 && (
            <ol className="space-y-2 max-h-80 overflow-y-auto">
              {matchInfo.chain.map((step, i) => (
                <li key={i} className="border-l-2 border-green-500/30 pl-2">
                  <div className="text-muted-foreground inline-flex items-center gap-0.5 flex-wrap">
                    <span className="mr-1">{i + 1}.</span>
                    <ExpressionRenderer expression={step.ruleLeft} size={14} />
                    <EquivalenceSymbol size={14} className="shrink-0" />
                    <ExpressionRenderer expression={step.ruleRight} size={14} />
                  </div>
                  <div className="mt-0.5">
                    <ExpressionRenderer expression={step.result} size={EXPR_SIZE_SM} />
                  </div>
                </li>
              ))}
            </ol>
          )}
          {startNodeDesc && (
            <div>
              <span className="font-medium text-foreground/80">Starting node of match: </span>
              <span className="text-muted-foreground">{startNodeDesc}</span>
            </div>
          )}
          {nodeMapEntries.length > 0 && (
            <div>
              <div className="font-medium text-foreground/80 mb-1">Node map (pattern → target):</div>
              <div className="font-mono text-muted-foreground space-y-0.5 max-h-32 overflow-y-auto">
                {nodeMapEntries.map(([patternId, targetId]) => (
                  <div key={patternId} className="flex gap-2">
                    <span className="shrink-0">{patternId}</span>
                    <span className="text-muted-foreground/80">→</span>
                    <span>{targetId}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {matchInfo.tcMapping && Object.keys(matchInfo.tcMapping).length > 0 && (
            <div>
              <div className="font-medium text-foreground/80 mb-1">\Tc mapping (operand → target expression):</div>
              <div className="font-mono text-muted-foreground space-y-1 max-h-40 overflow-y-auto">
                {Object.entries(matchInfo.tcMapping).map(([op, exprs]) => (
                  <div key={op} className="flex flex-col gap-0.5">
                    <span className="text-foreground/90">
                      <span className="text-primary">\Tc {op}</span>
                      <span className="text-muted-foreground/80 mx-1">→</span>
                    </span>
                    <div className="pl-2 space-y-0.5">
                      {exprs.map((e, i) => (
                        <div key={i} className="text-[11px] break-all">
                          <ExpressionRenderer expression={e || ','} size={EXPR_SIZE_SM} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {matchInfo.unmatchedTargetNodeSignatures && matchInfo.unmatchedTargetNodeSignatures.length > 0 && (
            <div>
              <div className="font-medium text-foreground/80 mb-1">Unmatched target nodes (context):</div>
              <div className="font-mono text-muted-foreground text-[11px] max-h-24 overflow-y-auto break-all">
                {matchInfo.unmatchedTargetNodeSignatures.join('; ')}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
