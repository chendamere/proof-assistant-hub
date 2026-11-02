import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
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
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function fp(s: string) {
  return ensure(s)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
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

const theoremPos = CO.indexOf(CHAPTER) * 100000 + 23;
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const prior = all.filter((r) => r.pos < theoremPos);
const index = buildRuleIndex(prior, new Map());
const sub0 = prior.find((r) => r.id === 'rules-of-relationship-of-subnode-0-lbifibj')!;

function j(a0: string, b0: string): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fp(A) === fp(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const L0 = ensure(
  `,\\Bb{i \\Pb j}{,\\Bb{m \\Pb n}{,\\Tc c_1,}{,\\Tc c_2,},}{,\\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
const R1 = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);

// Expand outer only
const midOuter = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_1,}{,\\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
console.log('L0→midOuter', j(L0, midOuter));
console.log('sub0 direct L0→midOuter', checkInferenceRules(L0, midOuter, sub0.leftSide, sub0.rightSide, { dagCache: index.dagCache }).match);
console.log('sub0 rev midOuter→L0', checkInferenceRules(midOuter, L0, sub0.leftSide, sub0.rightSide, { dagCache: index.dagCache }).match);

// Expand true-arm inner only
const midT = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,}, \\Bb{s_2 \\Pu}{, s_2 \\Os, \\Tc c_1,}{, s_2 \\Os, \\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
console.log('midOuter→midT', j(midOuter, midT));
console.log('midT→R1', j(midT, R1));
console.log('midOuter→R1', j(midOuter, R1));

// Also try: expand both inners in one soft hop via two sites - check if sub0 applies twice somehow
console.log('L0→R1', j(L0, R1));

// Check subnode-1 etc
for (const r of prior.filter((x) => x.id.includes('relationship-of-subnode-'))) {
  const m1 = checkInferenceRules(L0, midOuter, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match;
  const m2 = checkInferenceRules(L0, R1, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match;
  if (m1 || m2) console.log('hit', r.id, 'outer', m1, 'full', m2, '\n ', r.leftSide, '↔', r.rightSide);
}
