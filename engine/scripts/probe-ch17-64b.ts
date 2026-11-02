import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import {
  matchesAtomIntoRelBbTrailing,
  matchesCommonArmFactor,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 64;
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

const L2 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},');
const R2 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');

// Subnode distribute Pc into Pb Bb?
for (const r of prior) {
  const hit =
    checkInferenceRules(L2, R2, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match ||
    checkInferenceRules(L2, R2, r.rightSide, r.leftSide, { dagCache: index.dagCache }).match;
  if (hit) console.log('HIT', r.id, r.leftSide, '↔', r.rightSide);
}

// Search Pc + Pb Bb distribute
for (const r of prior) {
  if (
    /\\Pc/.test(r.leftSide) &&
    /\\Pb/.test(r.leftSide + r.rightSide) &&
    /\\Bb/.test(r.leftSide + r.rightSide) &&
    r.leftSide.length < 120
  ) {
    console.log(r.id, '|', r.leftSide, '↔', r.rightSide);
  }
}

console.log('atomInto', matchesAtomIntoRelBbTrailing(L2, R2));

// Try via Tc form then specialize? connectivity-27 style with Pb:
const mPb = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,\\Tc c_1,}{,\\Tc c_2,},');
const mPbR = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,\\Tc c_1,}{,i \\Pc j,\\Tc c_2,},');
console.log('Tc form', j(mPb, mPbR));

// Book false arm empty — maybe need display-if stripped Bb vs if(i Pb j)
const L2if = ensure(',i \\Pc j,\\Bb{if(i \\Pb j)}{,i \\Pb j,}{,},');
const R2if = ensure(',\\Bb{if(i \\Pb j)}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');
console.log('with if', j(L2if, R2if));

// s12 — factor with mid?
const L12 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,\\Or,}{,i \\Pc j,},');
const R12 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,\\Or,}{,},');
console.log('\ns12 helpers', {
  common: matchesCommonArmFactor(L12, R12),
  atom: matchesAtomIntoRelBbTrailing(L12, R12),
  der: matchesDerivedBbTransition(L12, R12),
  j: j(L12, R12),
});
// mid: expand false Or?
const m12a = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,\\Or,}{,i \\Pc j,\\Or,},');
const m12b = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,\\Or,}{,\\Or,},');
console.log('L12→m12a', j(L12, m12a));
console.log('m12a→m12b', j(m12a, m12b));
console.log('m12b→R12', j(m12b, R12));
// via connectivity-6 style extract?
for (const r of prior.filter((x) => /\\Bb\{if\(i \\Pb/.test(x.leftSide) || /\\Bb\{i \\Pb/.test(x.leftSide))) {
  if (x.leftSide.length < 100) console.log('PbBb', r.id, r.leftSide, '↔', r.rightSide);
}
