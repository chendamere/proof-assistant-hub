import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

export const CO = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Rules_of_Empty_Branch_Function',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Next_Order_Induction',
  'Recursive_Function_R',
  'Previous_Order_Induction',
  'Recursive_Function_R_Prev',
  'Rules_of_Node_Ring',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Rules_of_Relationship_of_Subnode',
];
export function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
export function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}
export const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
export const pos135 = CO.indexOf('Rules_of_Relationship_of_Subnode') * 100000 + 135;
export const SELF_ID = 'rules-of-relationship-of-subnode-133-ibjbifi';
export const index = buildRuleIndex(
  all.filter((r) => r.pos < pos135 && r.id !== SELF_ID),
  new Map()
);

/** All justifications for a -> b (identity / derived / every matching prior rule). */
export function jAll(a: string, b: string): string[] {
  const A = ensure(a);
  const B = ensure(b);
  const out: string[] = [];
  if (A === B) out.push('identity');
  if (matchesDerivedBbTransition(A, B)) out.push('derived');
  for (const rule of getRulesForTransition(index, A, B)) {
    if (
      checkInferenceRules(A, B, rule.leftSide, rule.rightSide, {
        dagCache: index.dagCache,
      }).match
    )
      out.push(rule.id);
  }
  return out;
}
export function j(a: string, b: string): string | null {
  const r = jAll(a, b);
  return r.length ? r[0]! : null;
}
/** Library rules first (first match only), then derived. Cheaper than jAll. */
export function jFast(a: string, b: string): string[] {
  const A = ensure(a);
  const B = ensure(b);
  if (A === B) return ['identity'];
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return [rule.id];
  }
  if (matchesDerivedBbTransition(A, B)) return ['derived'];
  return [];
}
export function chain(name: string, exprs: string[]) {
  console.log(`== ${name}`);
  let ok = true;
  for (let i = 0; i < exprs.length - 1; i++) {
    const r = process.env.ALL ? jAll(exprs[i]!, exprs[i + 1]!) : jFast(exprs[i]!, exprs[i + 1]!);
    if (!r.length) ok = false;
    console.log(`  h${i}: ${r.slice(0, 4).join(' | ') || 'FAIL'}\n     -> ${ensure(exprs[i + 1]!)}`);
  }
  console.log(ok ? '  CHAIN OK' : '  CHAIN BROKEN');
}


