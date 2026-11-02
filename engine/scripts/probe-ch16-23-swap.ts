import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';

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

const iSand = `\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,}`;
const mSand = `\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,}`;
const s1t = `\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_1,}{,s_1 \\Os,\\Tc c_3,}`;
const s1f = `\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_2,}{,s_1 \\Os,\\Tc c_4,}`;
const a = ensure(`,${iSand},${mSand},s_2 \\Os,\\Bb{s_2 \\Pu}{,${s1t},}{,${s1f},},`);
const b2 = ensure(`,${mSand},${iSand},s_2 \\Os,\\Bb{s_2 \\Pu}{,${s1t},}{,${s1f},},`);

const theoremPos = CO.indexOf('Rules_of_Relationship_of_Subnode') * 100000 + 23;
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const prior = all.filter((r) => r.pos < theoremPos);
const index = buildRuleIndex(prior, new Map());

let n = 0;
for (const rule of prior) {
  if (checkInferenceRules(a, b2, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match) {
    console.log('HIT', rule.id, rule.leftSide, '↔', rule.rightSide);
    n++;
    if (n > 10) break;
  }
}
console.log('total hits', n);
