import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex } from '../src/inferenceRules/ruleIndex';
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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 64;
const prior = all.filter((r) => r.pos < pos);
const index = buildRuleIndex(prior, new Map());
const sub32 = prior.find((r) => r.id.includes('subnode-32'))!;

const cases = [
  [
    ',i \\Pc j,\\Bb{if(i \\Pb j)}{,\\Tc c_1,}{,\\Tc c_2,},',
    ',\\Bb{if(i \\Pb j)}{,i \\Pc j,\\Tc c_1,}{,i \\Pc j,\\Tc c_2,},',
  ],
  [
    ',i \\Pc j,\\Bb{if(i \\Pb j)}{,i \\Pb j,}{,},',
    ',\\Bb{if(i \\Pb j)}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},',
  ],
  [
    ',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},',
    ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},',
  ],
  // connectivity-27 analog for Pc Bb
  [
    ',i \\Pc j,\\Bb{if(i \\Pc j)}{,\\Tc c_1,}{,\\Tc c_2,},',
    ',\\Bb{if(i \\Pc j)}{,i \\Pc j,\\Tc c_1,}{,i \\Pc j,\\Tc c_2,},',
  ],
];

for (const [a, b] of cases) {
  const A = ensure(a!);
  const B = ensure(b!);
  const m = checkInferenceRules(A, B, sub32.leftSide, sub32.rightSide, {
    dagCache: index.dagCache,
  });
  console.log('---');
  console.log(A);
  console.log(B);
  console.log('sub32', m.match, m);
}

// brute: any rule matches book s2?
const L = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},');
const R = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');
let n = 0;
for (const r of prior) {
  if (checkInferenceRules(L, R, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('HIT', r.id);
    n++;
  }
}
console.log('hits', n);

// connectivity-27 on Pc/Pc
const c27 = prior.find((r) => r.id.includes('connectivity-27'))!;
console.log('c27', c27.leftSide, '↔', c27.rightSide);
const Lc = ensure(',i \\Pc j,\\Bb{if(i \\Pc k)}{,\\Tc c_1,}{,\\Tc c_2,},');
const Rc = ensure(',\\Bb{if(i \\Pc k)}{,i \\Pc j,\\Tc c_1,}{,i \\Pc j,\\Tc c_2,},');
console.log(
  'c27 self',
  checkInferenceRules(Lc, Rc, c27.leftSide, c27.rightSide, { dagCache: index.dagCache }).match
);
