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

// then s8: drop Pb — book went It Ps → It Pb then drop with Pb?
const Lt8 = ensure(
  ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'
);
const Rt8 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,');
console.log('then8', j(Lt8, Rt8));
const t8a = ensure(
  ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Pb j,Rd(j):r,r \\Pu,j \\Os,'
);
console.log('Lt8→t8a', j(Lt8, t8a));
console.log('t8a→Rt8', j(t8a, Rt8));
// drop Pb with It Pb via tree-order-60? i Pb j, j Pb i → Or — not this
// tree-order something: It Pb j with i Pb j?
for (const r of prior) {
  if (
    checkInferenceRules(ensure(t8a), ensure(Rt8), r.leftSide, r.rightSide, {
      dagCache: index.dagCache,
    }).match
  ) {
    console.log('t8a→Rt8 via', r.id, r.leftSide, '↔', r.rightSide);
  }
}
for (const r of prior) {
  if (
    checkInferenceRules(Lt8, Rt8, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match
  ) {
    console.log('direct via', r.id, r.leftSide, '↔', r.rightSide);
  }
}
// Search It Pb / Pb absorb
for (const r of prior.filter((x) => /\\It \\Pb/.test(x.leftSide) || /\\It \\Pb/.test(x.rightSide))) {
  if (r.leftSide.length < 80) console.log('ItPb', r.id, r.leftSide, '↔', r.rightSide);
}
for (const r of prior.filter((x) => /\\Pb j/.test(x.leftSide) && /\\It/.test(x.leftSide + x.rightSide))) {
  if (r.leftSide.length < 90) console.log('PbIt', r.id, r.leftSide, '↔', r.rightSide);
}

// then s9
const Lt9 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,');
const Rt9 = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,');
console.log('\nthen9', j(Lt9, Rt9));
const steps = [
  ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,'),
  ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,'),
];
let cur = Lt9;
for (const s of steps) {
  console.log(j(cur, s), '→', s.slice(0, 50));
  cur = s;
}
console.log(j(cur, Rt9), '→R');

// stepwise bubble It left and r Pu right
const u1 = ensure(',i \\nPu,i \\Ob j,\\It \\Ps i,j \\On,Rd(j):r,r \\Pu,j \\Os,');
const u2 = ensure(',i \\nPu,\\It \\Ps i,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,');
const u3 = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,');
const u4 = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,');
console.log('Lt9→u1', j(Lt9, u1));
console.log('u1→u2', j(u1, u2));
console.log('u2→u3', j(u2, u3));
console.log('u3→u4', j(u3, u4));
console.log('u4→Rt9', j(u4, Rt9));
