/**
 * Web Worker for transition verification in ProofSteps.
 * A step passes only when a chain of the given rules justifies it.
 */

import { justify, setCertificates, type Certificates, type ChainStep } from '@engine/strict/chain';

type Rule = { id: string; leftSide: string; rightSide: string };

export type TransitionVerificationRequest = {
  id: string;
  targetLeft: string;
  targetRight: string;
  /** Omitted when the worker already holds this rule list. */
  rules?: Rule[];
  certs?: Certificates;
};

/** Serializable match details for UI (pattern used, where match started, node map). */
export type MatchInfo = {
  matchedRuleId: string;
  description?: string;
  startPosition?: number;
  side?: 'left' | 'right' | 'both';
  /** Original pattern rule before \\Tc holes are filled (e.g. axiom LHS). */
  ruleLeft?: string;
  /** Original pattern rule before \\Tc holes are filled (e.g. axiom RHS). */
  ruleRight?: string;
  /** Pattern after \\Tc operands are replaced by the matched subexpressions. */
  instantiatedPatternLeft?: string;
  instantiatedPatternRight?: string;
  /** Name of the inference rule that matched (e.g. "Equivalent Substitution"). */
  inferenceRuleName?: string;
  /** Node map: pattern node id → target node id (VF2 injection result). */
  nodeMap?: Record<string, string>;
  /** Unmatched target node signatures (op|operands) when check passed. */
  unmatchedTargetNodeSignatures?: string[];
  /** When rule has \Tc: operand → target expression(s) it mapped to. */
  tcMapping?: Record<string, string[]>;
  /** Every rule application that justifies the step, in order. */
  chain?: ChainStep[];
};

export type TransitionVerificationResponse = {
  id: string;
  matched: boolean;
  matchedRuleId?: string;
  matchInfo?: MatchInfo;
  reason?: string;
  error?: string;
};

let rules: Rule[] = [];

self.onmessage = (e: MessageEvent<TransitionVerificationRequest>) => {
  const { id, targetLeft, targetRight } = e.data;
  if (e.data.rules) rules = e.data.rules;
  if (e.data.certs) setCertificates(e.data.certs);
  try {
    const r = justify(targetLeft, targetRight, rules);
    const first = r.steps[0];
    const response: TransitionVerificationResponse = r.ok
      ? {
          id,
          matched: true,
          matchedRuleId: first?.ruleId ?? 'spacing',
          matchInfo: {
            matchedRuleId: first?.ruleId ?? 'spacing',
            description: first ? undefined : 'Both sides are the same expression',
            ruleLeft: first?.ruleLeft ?? targetLeft,
            ruleRight: first?.ruleRight ?? targetRight,
            inferenceRuleName: r.steps.length > 1 ? `Chain of ${r.steps.length} rule applications` : first ? 'Equivalent Substitution' : 'Spacing',
            chain: r.steps,
          },
        }
      : { id, matched: false, reason: r.reason };
    self.postMessage(response);
  } catch (err) {
    self.postMessage({ id, matched: false, error: err instanceof Error ? err.message : String(err) });
  }
};
