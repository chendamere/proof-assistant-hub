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
const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::23::'))!;
const steps = table[key]!.map(ensure);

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
  if (A === B) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const S1 = steps[1]!;
const S2 = steps[2]!;
const S3 = steps[3]!;
const S4 = steps[4]!;
const S5 = steps[5]!;

// --- 4→5 collapse via sub0 mids (reverse of expand) ---
const mid4a = ensure(
  `,\\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,},\\Bb{s_2 \\Pu}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_1,}{,\\Tc c_3,},}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_2,}{,\\Tc c_4,},},`
);
const mid4b = ensure(
  `,\\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,},\\Bb{s_2 \\Pu}{, s_2 \\Os, \\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,}, \\Bb{s_1 \\Pu}{, s_1 \\Os, \\Tc c_1,}{, s_1 \\Os, \\Tc c_3,},}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_2,}{,\\Tc c_4,},},`
);
console.log('=== 4→5 ===');
console.log('S4→mid4b', j(S4, mid4b));
console.log('mid4b→mid4a', j(mid4b, mid4a));
console.log('mid4a→S5', j(mid4a, S5));
console.log('S4→mid4a', j(S4, mid4a));

// Try collapsing true arm first from S4
console.log('sub0 S4→mid4b', checkInferenceRules(S4, mid4b, sub0.leftSide, sub0.rightSide, { dagCache: index.dagCache }).match);

// --- 1→2: pull m-sandwich out, redistribute Os ---
// Step A: pull Bb{m Pu}... out of both s1 arms
const mid1a = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);
console.log('\n=== 1→2 ===');
console.log('S1→mid1a', j(S1, mid1a));

// Step B: push s1 Os into both arms of each nested s2 Bb (null-12 style) — or pull then restructure
const mid1b = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_1,}{,s_1 \\Os,s_2 \\Os,\\Tc c_2,},}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_3,}{,s_1 \\Os,s_2 \\Os,\\Tc c_4,},},`
);
console.log('mid1a→mid1b', j(mid1a, mid1b));
console.log('mid1b==S2', mid1b === S2, j(mid1b, S2));
console.log('mid1a→S2', j(mid1a, S2));

// null-12 on nested?
const null12 = prior.find((r) => r.id.includes('null-comparison-12'))!;
console.log('null12', null12.leftSide, '↔', null12.rightSide);
console.log('null12 mid1a→mid1b', checkInferenceRules(mid1a, mid1b, null12.leftSide, null12.rightSide, { dagCache: index.dagCache }).match);

// null-15 is nest swap of s1/s2 - already used 2→3
// Is there a rule to factor Bb out of both arms?
const null19 = prior.find((r) => r.id.includes('null-comparison-19'))!;
console.log('null19', null19?.leftSide, '↔', null19?.rightSide);

// Search rules that might pull a Bb{m Pu} out
let hits = 0;
for (const rule of prior) {
  if (
    checkInferenceRules(S1, mid1a, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match
  ) {
    console.log('S1→mid1a via', rule.id);
    hits++;
    if (hits > 8) break;
  }
}
console.log('hits', hits);
