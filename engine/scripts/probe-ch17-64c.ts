import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';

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
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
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

const sub32 = prior.find((r) => r.id.includes('subnode-32'))!;
console.log('sub32', sub32.leftSide, '↔', sub32.rightSide);

const L2 = ',i \\Pc j,\\Bb{if(i \\Pb j)}{,i \\Pb j,}{,}';
const R2 = ',\\Bb{if(i \\Pb j)}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,}';
console.log('ensure L', ensure(L2));
console.log('ensure R', ensure(R2));
console.log('j if-form', j(L2, R2));
console.log(
  'direct sub32',
  checkInferenceRules(ensure(L2), ensure(R2), sub32.leftSide, sub32.rightSide, {
    dagCache: index.dagCache,
  }).match
);

const L2b = ',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,}';
const R2b = ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,}';
console.log('j display', j(L2b, R2b));
console.log(
  'direct sub32 display',
  checkInferenceRules(ensure(L2b), ensure(R2b), sub32.leftSide, sub32.rightSide, {
    dagCache: index.dagCache,
  }).match
);

// Tc specialization path
const Ltc = ',i \\Pc j,\\Bb{if(i \\Pb j)}{,\\Tc c_1,}{,\\Tc c_2,}';
const Rtc = ',\\Bb{if(i \\Pb j)}{,i \\Pc j,\\Tc c_1,}{,i \\Pc j,\\Tc c_2,}';
console.log('j Tc', j(Ltc, Rtc));

// Maybe need empty false as special Tc?
const L2c = ',i \\Pc j,\\Bb{if(i \\Pb j)}{,i \\Pb j,}{,\\Tc c_2,}';
const R2c = ',\\Bb{if(i \\Pb j)}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,\\Tc c_2,}';
console.log('j one Tc', j(L2c, R2c));

// s12 with if strip
const L12 = ',\\Bb{if(i \\Pb j)}{,i \\Pc j,\\Or,}{,i \\Pc j,}';
const R12 = ',i \\Pc j,\\Bb{if(i \\Pb j)}{,\\Or,}{,}';
console.log('\ns12', j(L12, R12), matchesCommonArmFactor(ensure(L12), ensure(R12)));

// Read common arm — what shapes does it accept?
import fs from 'fs';
const src = fs.readFileSync('engine/src/inferenceRules/caseFocus.ts', 'utf8');
const idx = src.indexOf('export function matchesCommonArmFactor');
console.log(src.slice(idx, idx + 1200));
