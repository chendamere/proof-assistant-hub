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
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);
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

const m1 = ensure(',i \\Oc i_1,i \\Oc i_2,\\Or,i_1 \\Os,i_2 \\Os,');
const R = ensure(',\\Or,');

// Bubble Os to their Oc
const p1 = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,\\Or,i_2 \\Os,');
const p2 = ensure(',i \\Oc i_2,\\Or,i_2 \\Os,'); // after first create-copy
console.log('m1→p1', j(m1, p1));
console.log('p1→p2', j(p1, p2));
console.log('p2→R', j(p2, R));

// Alternate: Or to the right end first
const q1 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Os,i_2 \\Os,\\Or,');
console.log('m1→q1', j(m1, q1));
const q2 = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,i_2 \\Os,\\Or,');
console.log('q1→q2', j(q1, q2));
console.log('q2→R via double?', j(q2, R));
const q3 = ensure(',i \\Oc i_2,i_2 \\Os,\\Or,');
console.log('q2→q3', j(q2, q3));
console.log('q3→R', j(q3, R));

// Or past Os
const treeOr = all.find((r) => r.id.includes('tree-order-induction-7'));
console.log('tree7', treeOr?.leftSide, treeOr?.rightSide);
const errRel = all.find((r) => r.id === 'error-release');
console.log('error-release', errRel?.leftSide, errRel?.rightSide);
