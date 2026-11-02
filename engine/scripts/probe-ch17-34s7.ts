import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';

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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 34;
const prior = all.filter((r) => r.pos < pos);
const index = buildRuleIndex(prior, new Map());

const L = ensure(',i \\Oc i_0,i \\Oc n,i \\Ps i_0,\\It \\Ps i,i_0 \\Os,');
const R = ensure(',i \\Oc i_0,i \\Oc n,\\It \\Ps i,i_0 \\Os,');

// Try bubbling Ps next to Os then dropping
const m1 = ensure(',i \\Oc i_0,i \\Oc n,\\It \\Ps i,i \\Ps i_0,i_0 \\Os,');
const m2 = ensure(',i \\Oc i_0,i \\Oc n,i \\Ps i_0,i_0 \\Os,\\It \\Ps i,');

function j(a: string, b: string) {
  if (ensure(a) === ensure(b)) return 'identity';
  for (const rule of getRulesForTransition(index, ensure(a), ensure(b))) {
    if (checkInferenceRules(ensure(a), ensure(b), rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}
console.log('L→m1', j(L, m1));
console.log('L→m2', j(L, m2));
console.log('m1→R', j(m1, R));

// Brute: any prior rule matches L→R?
let hits = 0;
for (const rule of prior) {
  if (checkInferenceRules(L, R, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match) {
    console.log('HIT', rule.id, rule.leftSide, '↔', rule.rightSide);
    hits++;
    if (hits > 5) break;
  }
}
console.log('hits', hits);

// Soft?
console.log('soft', checkInferenceRules(L, R, ',\\Tc c_1,', ',\\Tc c_1,', { dagCache: index.dagCache }).match);

// copy-identical / create-copy variants
for (const r of prior.filter((x) => /copy-identical|create-copy|Ps i|identical-4|thm-Ps/.test(x.id))) {
  if (checkInferenceRules(L, R, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('ps-hit', r.id, r.leftSide, '↔', r.rightSide);
  }
}
