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

// Via error-release? drop Os with Or
const e1 = ensure(',i \\Oc i_1,i \\Oc i_2,\\Or,i_2 \\Os,'); // drop i1 Os
const e2 = ensure(',i \\Oc i_1,i \\Oc i_2,\\Or,'); // drop both Os
console.log('m1→e1', j(m1, e1));
console.log('e1→e2', j(e1, e2));
console.log('e2→R', j(e2, R));

// Bubble Or right past Os via swap?
const s1 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Os,\\Or,i_2 \\Os,');
const s2 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Os,i_2 \\Os,\\Or,');
console.log('m1→s1', j(m1, s1));
console.log('s1→s2', j(s1, s2));

// rearrange then create
const q2 = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,i_2 \\Os,\\Or,');
console.log('s2→q2', j(s2, q2));

// Direct create-copy from adjacent pairs without Or move:
// create-copy is Oc a, a Os ↔ empty?
const cc = all.find((r) => r.id === 'create-copy');
console.log('create-copy', cc?.leftSide, '↔', cc?.rightSide);

const nest = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,\\Or,i_2 \\Os,');
console.log('m1→nest', j(m1, nest));
console.log('nest→half', j(nest, ensure(',i \\Oc i_2,\\Or,i_2 \\Os,')));
console.log('half→R', j(ensure(',i \\Oc i_2,\\Or,i_2 \\Os,'), R));

// Or then create without moving Or to end — create-copy with Or in middle?
const mid = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,\\Or,i_2 \\Os,');
const mid2 = ensure(',i \\Oc i_2,\\Or,i_2 \\Os,');
console.log('mid→mid2', j(mid, mid2));
console.log('mid2→R', j(mid2, R));

// error-release after nest: i Os with Or nearby
const nestDrop = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,\\Or,');
console.log('nest→nestDrop', j(nest, nestDrop));
console.log('nestDrop→?', j(nestDrop, ensure(',i \\Oc i_1,i_1 \\Os,\\Or,')));
console.log('to Or via create then error?', j(ensure(',i \\Oc i_1,i_1 \\Os,\\Or,'), R));
