import { just, ensure, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${l}: ${j ?? 'FAIL'}${d ? ' [derived]' : ''}`);
  return !!j;
};

// Mirror Rc.tex 845→846 style: replace In Ps with In Pn while nPu stays
{
  console.log('=== Ps→Pn replace (nPu remains) ===');
  const A = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const B = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('direct replace', A, B);

  // Inside Bb like Rc
  const wrap = (f: string) =>
    ensure(`,i_1 \\nPu, \\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\nPu, Rc(i_1; j_1),}{${f}},`);
  const fPs = ', i_1 \\On, \\In \\Ps i_1, j_1 \\On, Rc(i_1; j_1), i_1 \\nPu,';
  const fPn = ', i_1 \\On, \\In \\Pn i_1, j_1 \\On, Rc(i_1; j_1), i_1 \\nPu,';
  step('Bb arm Ps→Pn', wrap(fPs), wrap(fPn));
  step('bare arm', ensure(fPs), ensure(fPn));
}

// Try theorem number of Rc (53) for the Bb hop - what thm # is that proof?
{
  console.log('\n=== check Rc thm just for 845-style ===');
  // Use a high theorem number in Recursive_Function_Rc chapter - actually just() is chapter-locked to 148's CO.
  // Test with checkInferenceRules against def-SHi-next variants
}

// From A: have In Ps at front with i1 nPu after
{
  console.log('\n=== front In Ps with trailing nPu ===');
  const A = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const B = ensure(
    `,\\In \\Pn i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('front replace', A, B);
}

// Probe the actual Rc hop with Rc chapter just - write mini
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { earlyRulePosition } from '../../src/data/rulePosition';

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
  'Recursive_Function_Rc',
];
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
const thmPos = CO.indexOf('Recursive_Function_Rc') * 100000 + 53;
const index = buildRuleIndex(
  all.filter((r) => r.pos < thmPos),
  new Map()
);

const A = ensure(
  `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, i \\nPu, i \\On, Rc(i;j), j \\Pu,}{, \\In \\Ps i, i \\On, j \\On, Rc(i;j), i \\nPu, i \\On,},`
);
const B = ensure(
  `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, i \\nPu, i \\On, Rc(i;j), j \\Pu,}{, i \\On, \\In \\Pn i, j \\On, Rc(i;j), i \\nPu, i \\On,},`
);
console.log('\n=== Rc53 Bb hop ===');
console.log('A', A);
console.log('B', B);
if (matchesDerivedBbTransition(A, B)) console.log('derived!');
for (const rule of getRulesForTransition(index, A, B)) {
  const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
  if (r.match) {
    console.log('MATCH', rule.id);
    break;
  }
}
// also try false arms alone
const fA = ensure(`,\\In \\Ps i, i \\On, j \\On, Rc(i;j), i \\nPu, i \\On,`);
const fB = ensure(`,i \\On, \\In \\Pn i, j \\On, Rc(i;j), i \\nPu, i \\On,`);
console.log('false arm alone derived?', matchesDerivedBbTransition(fA, fB));
for (const rule of getRulesForTransition(index, fA, fB)) {
  const r = checkInferenceRules(fA, fB, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
  if (r.match) {
    console.log('false MATCH', rule.id, rule.leftSide, '=>', rule.rightSide);
    break;
  }
}
console.log('false direct rules scanned');
