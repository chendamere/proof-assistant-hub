import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

export const CHAPTER = 'Recursive_Function_Rc';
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
  'Tree_Order_Induction',
  'Recursive_Function_Rc',
];

/** Match verify-all-chapters: normalizeSpacing only (includes stripDisplayIf). */
export function ensure(s: string) {
  let t = normalizeSpacing(s).replace(/([A-Za-z0-9])\\/g, '$1 \\').trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
export function fp(s: string) {
  return ensure(s)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

export function makeIndex(thmNum: number, excludeIds: string[] = []) {
  const thmPos = CO.indexOf(CHAPTER) * 100000 + thmNum;
  const excl = new Set(excludeIds);
  const prior = [...axioms, ...definitions, ...theorems]
    .map((r) => ({ id: r.id, leftSide: r.leftSide, rightSide: r.rightSide, pos: posOf(r.id) }))
    .filter((r) => r.pos < thmPos && !excl.has(r.id));
  return buildRuleIndex(prior, new Map());
}

export function j(
  index: ReturnType<typeof buildRuleIndex>,
  a0: string,
  b0: string
): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fp(A) === fp(B)) return 'identity';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (rule.id === 'thm-empty-branch-null') continue;
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return null;
}

export function loadInduction(thmNum: number) {
  const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
    proofs: Record<string, Array<{ base: string[]; then: string[]; hypothesis?: { left: string; right: string } }>>;
  };
  const key = Object.keys(data.proofs).find((k) => k.startsWith(`${CHAPTER}::${thmNum}::`));
  if (!key) throw new Error('no induction key ' + thmNum);
  return { key, proofs: data.proofs[key]! };
}

export function chain(
  index: ReturnType<typeof buildRuleIndex>,
  name: string,
  exprs: string[]
) {
  console.log('==', name);
  let ok = true;
  for (let i = 0; i < exprs.length - 1; i++) {
    const r = j(index, exprs[i]!, exprs[i + 1]!);
    if (!r) ok = false;
    console.log(`  h${i}: ${r ?? 'FAIL'}\n     -> ${ensure(exprs[i + 1]!)}`);
  }
  console.log(ok ? '  CHAIN OK' : '  CHAIN BROKEN');
  return ok;
}
