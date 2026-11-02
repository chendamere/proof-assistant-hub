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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 62;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);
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

// s3: Os past two Pb
const L3 = ensure(',i \\Oc i_1,i \\Oc i_2,i_2 \\Os,i_1 \\Pb i,i_1 \\Pb i,i_1 \\Os,');
const R3 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const a = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_2 \\Os,i_1 \\Pb i,i_1 \\Os,');
const b = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_1 \\Pb i,i_2 \\Os,i_1 \\Os,');
console.log('s3 L→a', j(L3, a));
console.log('s3 a→b', j(a, b));
console.log('s3 b→R', j(b, R3));

const subRel = all.find((r) => r.id === 'swap-subnode-release')!;
console.log('swap-subnode-release', subRel.leftSide, '↔', subRel.rightSide);
const pbOs = all.find((r) => r.leftSide.includes('\\Pb') && r.leftSide.includes('\\Os') && r.id.includes('subnode'));
console.log(
  'subnode Pb Os rules',
  all
    .filter((r) => r.pos < pos && /\\Pb/.test(r.leftSide) && /\\Os/.test(r.leftSide))
    .slice(0, 15)
    .map((r) => r.id + ' ' + r.leftSide + ' ↔ ' + r.rightSide)
);

// s11
const L11 = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const R11 = ensure(',i \\Oc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const c = ensure(',i \\Oc i_1,i \\Ps i_1,i \\Oc i_2,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,');
const d = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,'); // drop Pc?
console.log('\ns11 L→c', j(L11, c));
console.log('s11 direct', j(L11, R11));

// s15
const L15 = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_2,\\Or,i_1 \\Os,i_2 \\Os,');
const R15 = ensure(',\\Or,');
const e = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,i \\Ps i_2,\\Or,i_2 \\Os,');
const f = ensure(',i \\Oc i_2,i \\Ps i_2,\\Or,i_2 \\Os,'); // after first create-copy
const g = ensure(',i \\Oc i_2,\\Or,i_2 \\Os,');
const h = ensure(',\\Or,');
console.log('\ns15 L→e', j(L15, e));
console.log('s15 path guesses', [j(L15, e), j(e, f), j(f, g), j(g, h)]);
