import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CO = [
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
];
function ensure(s: string) {
  let t = normalizeSpacing(s).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 69;
const prior = all.filter((r) => r.pos < pos);
const index = buildRuleIndex(prior, new Map());
function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (A === B) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

// Pb drop candidates: short rules involving Pb that shrink
for (const r of prior) {
  const L = r.leftSide.split(',').filter((x) => x.trim()).length;
  const R = r.rightSide.split(',').filter((x) => x.trim()).length;
  if (!/\\Pb/.test(r.leftSide)) continue;
  if (R >= L) continue;
  if (r.leftSide.length > 100) continue;
  console.log(r.id, '|', r.leftSide.trim(), '↔', r.rightSide.trim());
}

const Lt8 = ensure(
  ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'
);
const Rt8 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,');

// Via Ob+Pb collapse?
const m1 = ensure(
  ',i \\nPu,i \\Ob j,i \\Pb j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'
);
console.log('\nLt8→m1 bubble Pb to Ob', j(Lt8, m1));
console.log('m1→Rt8', j(m1, Rt8));

// create-subnode reverse? Ob j, j Os with Pb?
// i Ob j, i Pb j → ?
for (const r of prior.filter((x) => /\\Ob/.test(x.leftSide) && /\\Pb/.test(x.leftSide))) {
  if (x.leftSide.length < 90) console.log('ObPb', r.id, r.leftSide, '↔', r.rightSide);
}
