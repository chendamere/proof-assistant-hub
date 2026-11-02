import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CHAPTER = 'Tree_Order_Induction';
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
const pos = CO.indexOf(CHAPTER) * 100000 + 34;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);

function j(a0: string, b0: string) {
  const A = ensure(a0);
  const B = ensure(b0);
  if (A === B) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const L1 = ensure(',i \\Oc i_0,i_0 \\Os,\\It \\Ps i,i \\Oc n,');
const R1 = ensure(',i \\Oc i_0,\\It \\Ps i,i \\Oc n,i_0 \\Os,');
const m1 = ensure(',i \\Oc i_0,\\It \\Ps i,i_0 \\Os,i \\Oc n,');
console.log('s1 L→m1', j(L1, m1));
console.log('s1 m1→R', j(m1, R1));
console.log('s1 direct', j(L1, R1));

const tree5 = all.find((r) => r.id.includes('tree-order-induction-5'))!;
console.log('tree5', tree5.id, tree5.leftSide, '↔', tree5.rightSide, 'pos', tree5.pos, '<', pos);

const L7 = ensure(',i \\Oc i_0,i \\Oc n,i \\Ps i_0,\\It \\Ps i,i_0 \\Os,');
const R7 = ensure(',i \\Oc i_0,i \\Oc n,\\It \\Ps i,i_0 \\Os,');
console.log('s7', j(L7, R7));

const L8 = ensure(',i \\Oc i_0,i \\Oc n,\\It \\Ps i,i_0 \\Os,');
const R8 = ensure(',i \\Oc i_0,i_0 \\Os,i \\Oc n,\\It \\Ps i,');
const m8a = ensure(',i \\Oc i_0,i \\Oc n,i_0 \\Os,\\It \\Ps i,');
const m8b = ensure(',i \\Oc i_0,i_0 \\Os,i \\Oc n,\\It \\Ps i,');
console.log('s8 L→m8a', j(L8, m8a));
console.log('s8 m8a→R', j(m8a, R8));
console.log('s8 L→m8b', j(L8, m8b));
console.log('s8 direct', j(L8, R8));

// List swap/release rules that might move Os past Oc or It
for (const id of [
  'tree-order-induction-5-tsijs',
  'swap-release-release',
  'swap-copy-release',
  'release-next',
  'swap-id-release',
]) {
  const r = all.find((x) => x.id === id);
  if (r) console.log(id, r.leftSide, '↔', r.rightSide);
}
