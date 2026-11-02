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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 62;
const prior = all.filter((r) => r.pos < pos);
const index = buildRuleIndex(prior, new Map());
function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (A === B) return 'identity';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const L = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const R = ensure(',i \\Oc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');

// Move Ps next to Oc i1, drop via copy-identical; move Pc next to Oc and drop
const m1 = ensure(',i \\Oc i_1,i \\Ps i_1,i \\Oc i_2,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const m2 = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,'); // dropped Ps
const m3 = ensure(',i \\Oc i_1,i \\Pc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const m4 = ensure(',i \\Oc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,'); // = R

console.log('L→m1', j(L, m1));
console.log('m1→m2', j(m1, m2));
console.log('m2→m3', j(m2, m3));
console.log('m3→m4', j(m3, m4));
console.log('m4→R', j(m4, R));

// What drops Oc + Pc?
for (const r of prior.filter((x) => /Pc/.test(x.leftSide) && /Oc/.test(x.leftSide))) {
  if (
    checkInferenceRules(m3, m4, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match ||
    checkInferenceRules(m2, R, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match
  ) {
    console.log('PcOc', r.id, r.leftSide, '↔', r.rightSide);
  }
}

// search drop Pc next to Oc
const m2b = ensure(',i \\Oc i_1,i \\Pc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
console.log('m2→m2b', j(m2, m2b));
console.log('m2b→R', j(m2b, R));

for (const r of prior) {
  if (checkInferenceRules(m2b, R, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('m2b→R via', r.id, r.leftSide, '↔', r.rightSide);
  }
}
