import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex } from '../src/inferenceRules/ruleIndex';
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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 62;
const prior = all.filter((r) => r.pos < pos);
const index = buildRuleIndex(prior, new Map());

const A = ensure(',i \\Oc i_1,i \\Pc i_1,');
const B = ensure(',i \\Oc i_1,');
for (const r of prior) {
  if (checkInferenceRules(A, B, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('simple', r.id, r.leftSide, '↔', r.rightSide);
  }
}

const A2 = ensure(',i \\Oc i_1,i \\Ps i_1,i \\Pc i_1,');
const B2 = ensure(',i \\Oc i_1,');
for (const r of prior) {
  if (checkInferenceRules(A2, B2, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('both', r.id, r.leftSide, '↔', r.rightSide);
  }
}

const A3 = ensure(',i \\Oc i_1,i \\Ps i_1,i \\Pc i_1,');
const B3 = ensure(',i \\Oc i_1,i \\Ps i_1,');
for (const r of prior) {
  if (checkInferenceRules(A3, B3, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('dropPc', r.id, r.leftSide, '↔', r.rightSide);
  }
}

// How was Pc introduced 292→293?
const P = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i_2 \\Pb i,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const Q = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i \\Pc i_1,i_2 \\Pb i,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
for (const r of prior) {
  if (checkInferenceRules(P, Q, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('introPc', r.id, r.leftSide, '↔', r.rightSide);
  }
}
