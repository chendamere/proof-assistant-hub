/**
 * Shared helpers for Rules_of_Assign_Operator_Temp_Space (ch21) probing.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

export const CHAPTER = 'Rules_of_Assign_Operator_Temp_Space';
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
  'Rules_of_Number_Equal_Relationship',
  'Rules_of_Number_More_Less_Than',
  'Rules_of_Assign_Operator_Temp_Space',
];

export function ensure(s: string) {
  let t = normalizeSpacing(s).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
export function fingerprint(expr: string): string {
  return ensure(expr)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/;\s+/g, ';')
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
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));

const idxCache = new Map<number, ReturnType<typeof buildRuleIndex>>();
export function indexFor(thm: number) {
  const pos = CO.indexOf(CHAPTER) * 100000 + thm;
  let i = idxCache.get(pos);
  if (!i) {
    i = buildRuleIndex(
      all.filter((r) => r.pos < pos),
      new Map()
    );
    idxCache.set(pos, i);
  }
  return i;
}

export type Hyp = { leftSide: string; rightSide: string } | null;

export function just(thm: number, a0: string, b0: string, hyp: Hyp = null): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (/<\d+>/.test(A + B)) return null;
  const index = indexFor(thm);
  try {
    if (hyp) {
      const r = checkInferenceRules(A, B, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
      if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? hyp.leftSide).trim()) return 'hyp';
    }
    for (const rule of getRulesForTransition(index, A, B)) {
      // skip own theorem if numbering aliases (assign-temp-space)
      // key N in the proof table is rule id N-1; the index already excludes it, this is a guard only
      if (rule.id.includes(`assign-operator-temp-space-${thm - 1}-`)) continue;
      const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
      if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return rule.id;
    }
    if (matchesDerivedBbTransition(A, B)) return 'derived';
  } catch {
    return null;
  }
  return null;
}

export function hypFor(thm: number, which = 0): Hyp {
  const d = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
    proofs?: Record<string, Array<{ hypothesis: { left: string; right: string } | null }>>;
  };
  for (const [k, v] of Object.entries(d.proofs ?? {})) {
    if (k.startsWith(CHAPTER + '::' + thm + '::')) {
      const h = v[which]?.hypothesis;
      return h ? { leftSide: h.left, rightSide: h.right } : null;
    }
  }
  return null;
}

export function stepsFor(thm: number, part: string, proofIdx = 0): string[] {
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
    string,
    Array<{ base: string[]; then: string[] }>
  >;
  if (part !== 'flat') {
    const key = Object.keys(ind).find((k) => k.startsWith(`${CHAPTER}::${thm}::`));
    if (!key) throw new Error('no induction for ' + thm);
    return ind[key]![proofIdx]![part as 'base' | 'then'];
  }
  const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
  const tk = Object.keys(table).find((k) => k.startsWith(`${CHAPTER}::${thm}::`))!;
  return table[tk]!;
}

export function checkPath(thm: number, path: string[], hyp: Hyp = null, verbose = true): number {
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!, hyp);
    if (verbose) console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) return i;
  }
  return -1;
}
