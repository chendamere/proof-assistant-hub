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

// base s3: bubble second Pu right past Oc Ps
const Lb3 = ensure(',i \\Pu,i \\Pu,i \\Oc r,i \\Ps r,');
const Rb3 = ensure(',i \\Pu,i \\Oc r,i \\Ps r,i \\Pu,');
console.log('base3', j(Lb3, Rb3));
const b3a = ensure(',i \\Pu,i \\Oc r,i \\Pu,i \\Ps r,');
const b3b = ensure(',i \\Pu,i \\Oc r,i \\Ps r,i \\Pu,');
console.log('Lb3→b3a', j(Lb3, b3a));
console.log('b3a→Rb3', j(b3a, Rb3));

// then s2: It Ps past nPu Ob On
const Lt2 = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,');
const Rt2 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,j \\Os,');
console.log('\nthen2', j(Lt2, Rt2));
const t2a = ensure(',i \\nPu,\\It \\Ps i,i \\Ob j,j \\On,Rd(j):r,j \\Os,');
const t2b = ensure(',i \\nPu,i \\Ob j,\\It \\Ps i,j \\On,Rd(j):r,j \\Os,');
const t2c = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,j \\Os,');
console.log('Lt2→t2a', j(Lt2, t2a));
console.log('t2a→t2b', j(t2a, t2b));
console.log('t2b→t2c', j(t2b, t2c));
console.log('t2c→Rt2', j(t2c, Rt2));

// It Ps swap rules
for (const r of prior.filter((x) => x.leftSide.includes('\\It') && x.leftSide.length < 60)) {
  if (/\\It \\Ps/.test(x.leftSide) || /\\It \\Ps/.test(x.rightSide)) {
    console.log('ItPs', r.id, r.leftSide, '↔', r.rightSide);
  }
}

// then s8: drop Pb
const Lt8 = ensure(
  ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'
);
const Rt8 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,');
console.log('\nthen8', j(Lt8, Rt8));
// Pb with It Pb? tree-order may have Pb drop with It
const t8a = ensure(
  ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Pb j,Rd(j):r,r \\Pu,j \\Os,'
);
console.log('Lt8→t8a ItPs→ItPb', j(Lt8, t8a));
console.log('t8a→Rt8 drop?', j(t8a, Rt8));
// via Or contradiction Pb?
const t8b = ensure(
  ',i \\nPu,i \\Ob j,j \\On,\\Or,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'
);
console.log('Lt8→t8b Or', j(Lt8, t8b));

// then s9 rearrange
const Lt9 = ensure(',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,');
const Rt9 = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,');
console.log('\nthen9', j(Lt9, Rt9));
const t9a = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,');
const t9b = ensure(',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,');
console.log('Lt9→t9a', j(Lt9, t9a));
console.log('t9a→t9b', j(t9a, t9b));
console.log('t9b→Rt9', j(t9b, Rt9));
