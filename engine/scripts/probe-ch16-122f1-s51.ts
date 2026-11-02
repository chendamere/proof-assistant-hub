import fs from 'fs';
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
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::122::'))!;
const allSteps = table[key]!;
const chunks: string[][] = [[]];
for (const st of allSteps) {
  const n = normalizeSpacing(st);
  if (n === ',' || n === '') {
    if (chunks[chunks.length - 1]!.length) chunks.push([]);
    continue;
  }
  chunks[chunks.length - 1]!.push(st);
}
const steps = chunks.filter((c) => c.length >= 2)[1]!.map(ensure);
const L = steps[51]!;
const R = steps[52]!;
const L53 = steps[52]!;
const R53 = steps[53]!;

const theoremPos = CO.indexOf(CHAPTER) * 100000 + 122;
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const prior = all.filter((r) => r.pos < theoremPos);
const index = buildRuleIndex(prior, new Map());

function j(a0: string, b0: string): string | null {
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

// 51→52: focus nested Bb in true arm to i Od s2, s2 Os then create-id
const midFocus = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{,i \\Od s_2, s_2 \\Os, s_1 \\Os, \\Tc c_1,}{,\\Bb{i \\Pu}{,i \\Od s_2,}{ , i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2,}{, i \\Od s_2,}, t_2 \\Os,},  \\Bb{s_2 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_3,}{, s_2 \\Os, s_1 \\Os, \\Tc c_2,},},`
);
console.log('L→midFocus', j(L, midFocus));
console.log('midFocus→R', j(midFocus, R));

// create-id alone from L? 
const createId = prior.find((r) => r.id === 'create-id')!;
console.log('create-id', createId?.leftSide, '↔', createId?.rightSide);
console.log('L→R create-id', createId && checkInferenceRules(L, R, createId.leftSide, createId.rightSide, { dagCache: index.dagCache }).match);

// 52→53: collapse second sandwich via sub0
const sub0 = prior.find((r) => r.id.includes('relationship-of-subnode-0'))!;
console.log('\n52→53 L', L53);
console.log('52→53 R', R53);
console.log('direct', j(L53, R53));

// Pull s1 Os out of Bb{s2 Pu} first
const midOs = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Tc c_1,}{,\\Bb{i \\Pu}{,i \\Od s_2,}{ , i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2,}{, i \\Od s_2,}, t_2 \\Os,}, s_1 \\Os, \\Bb{s_2 \\Pu}{, s_2 \\Os, \\Tc c_3,}{, s_2 \\Os, \\Tc c_2,},},`
);
console.log('L53→midOs', j(L53, midOs));
console.log('midOs→R53', j(midOs, R53));
console.log('sub0 midOs→R53', checkInferenceRules(midOs, R53, sub0.leftSide, sub0.rightSide, { dagCache: index.dagCache }).match);

// After pulling Os, collapse Bb{i Pu}... Bb{s2 Pu}{s2 Os,c3}{s2 Os,c2} → Bb{i Pb j}{c3}{c2}
const midCollapse = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Tc c_1,}{, s_1 \\Os, \\Bb{i \\Pb j}{, \\Tc c_3,}{, \\Tc c_2,},},`
);
console.log('midOs→midCollapse', j(midOs, midCollapse));
console.log('midCollapse→R53', j(midCollapse, R53));
