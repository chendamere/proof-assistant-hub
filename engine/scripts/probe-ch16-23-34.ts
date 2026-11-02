import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';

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
const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::23::'))!;
const steps = table[key]!.map(ensure);
const S3 = steps[3]!;
const S4 = steps[4]!;

const theoremPos = CO.indexOf(CHAPTER) * 100000 + 23;
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const index = buildRuleIndex(
  all.filter((r) => r.pos < theoremPos),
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

console.log('S3', S3);
console.log('S4', S4);

// Reverse of 1→2: first pull Os out of nested s1 arms
const mid3a = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_1,}{,s_1 \\Os,\\Tc c_3,},}{,s_2 \\Os,\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_2,}{,s_1 \\Os,\\Tc c_4,},},`
);
// Only true arm Os pull first
const mid3aT = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_1,}{,s_1 \\Os,\\Tc c_3,},}{,\\Bb{s_1 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_2,}{,s_1 \\Os,s_2 \\Os,\\Tc c_4,},},`
);
console.log('S3→mid3aT', j(S3, mid3aT));
console.log('mid3aT→mid3a', j(mid3aT, mid3a));
console.log('commonArm S3→mid3a', matchesCommonArmFactor(S3, mid3a));

// Then push i sandwich into s2 arms (factor i from top into s2)
const mid3b = ensure(
  `,\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_1,}{,s_1 \\Os,\\Tc c_3,},}{,s_2 \\Os,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Tc c_2,}{,s_1 \\Os,\\Tc c_4,},},`
);
console.log('mid3a→mid3b', j(mid3a, mid3b));
console.log('mid3b→S4', j(mid3b, S4));
console.log('commonArm mid3a→mid3b', matchesCommonArmFactor(mid3a, mid3b));
console.log('S3→S4', j(S3, S4));
