import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CHAPTER = 'Rules_of_Relationship_of_Subnode';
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
const pos = CO.indexOf(CHAPTER) * 100000 + 145;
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

// s0: double Pb expand — mid after first
const L0 = ensure(',i \\Pb m,j \\Pb n,\\Blb{i \\Ps j}{,}{,},');
const R0 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const m0a = ensure(',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\Pb n,\\Blb{i \\Ps j}{,}{,},');
console.log('s0 L→m0a', j(L0, m0a));
console.log('s0 m0a→R', j(m0a, R0));
console.log('s0 direct', j(L0, R0));

const exp = prior.find((r) => r.leftSide.includes('i \\Pb j') && r.rightSide.includes('i \\Ob t'));
console.log('expand', exp?.id, exp?.leftSide, '↔', exp?.rightSide);

// s1: push into Blb both arms
const L1 = R0;
const R1 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{i \\Ps j}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
console.log('\ns1', j(L1, R1));
// mid: rearrange then distribute
const m1a = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('L1→m1a', j(L1, m1a));
console.log('m1a→R1', j(m1a, R1));
// stepwise bubble
const m1b = ensure(
  ',i \\nPu,i \\Ob t_1,j \\nPu,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('L1→m1b', j(L1, m1b));

// via common arm reverse / Blb distribute
console.log('derived s1', matchesDerivedBbTransition(L1, R1));

// s3: introduce Pu next to Ob
const L3 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{t_1 \\Ps t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
const R3 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pu,j \\Ob t_2,t_2 \\Pu,\\Blb{t_1 \\Ps t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
console.log('\ns3', j(L3, R3));
const m3a = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pu,j \\Ob t_2,\\Blb{t_1 \\Ps t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
console.log('L3→m3a', j(L3, m3a));
console.log('m3a→R3', j(m3a, R3));

// s6: drop Pu
const L6 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pu,t_2 \\Pu,\\Blb{t_1 \\Pc t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
const R6 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{t_1 \\Pc t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
console.log('\ns6', j(L6, R6));
const m6a = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pu,\\Blb{t_1 \\Pc t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);
console.log('L6→m6a drop t2 Pu', j(L6, m6a));
console.log('m6a→R6', j(m6a, R6));

// s19: fold both Pb
const L19 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{m \\Pc n}{,}{,},'
);
const R19 = ensure(',i \\Pb m,j \\Pb n,\\Blb{m \\Pc n}{,}{,},');
console.log('\ns19', j(L19, R19));
const m19a = ensure(',i \\Pb m,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{m \\Pc n}{,}{,},');
console.log('L19→m19a', j(L19, m19a));
console.log('m19a→R19', j(m19a, R19));
