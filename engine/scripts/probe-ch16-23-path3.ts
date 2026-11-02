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

const mid1a = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);

// Push s1 Os into true-arm nested s2 only
const mid1aT = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_1,}{,s_1 \\Os,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);
const mid1b = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_1,}{,s_1 \\Os,s_2 \\Os,\\Tc c_2,},}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_3,}{,s_1 \\Os,s_2 \\Os,\\Tc c_4,},},`
);

console.log('mid1a→mid1aT', j(mid1a, mid1aT));
console.log('mid1aT→mid1b', j(mid1aT, mid1b));
console.log('mid1b→S2', j(mid1b, S2));

// Try alternate path for S1→mid1a: first swap Bb{m} left past nothing; or push Os into Bb{m}? 
// Maybe: distribute — from S1, first push s1 Os into Bb{m Pu} arms? That would mess up.

// Alternate mid: keep m inside but restructure Os first then factor
const alt1 = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{s_1 \\Pu}{,\\Bb{m \\Pu}{,s_1 \\Os,m \\Od s_2,}{,s_1 \\Os,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);
console.log('S1→alt1 (Os into m true)', j(S1, alt1));

// Check soft for S1→mid1a
console.log('soft S1→mid1a', checkInferenceRules(S1, mid1a, ',\\Tc c_1,', ',\\Tc c_1,', { dagCache: index.dagCache }).match);

// Is there create-copy / factor Bb via null-15 related?
// Search: rules whose both sides mention two Blb/Bb and Pu
const cand = prior.filter(
  (r) =>
    (r.leftSide.match(/\\B[bl]b/g) || []).length >= 2 &&
    (r.rightSide.match(/\\B[bl]b/g) || []).length >= 2 &&
    /\\Pu/.test(r.leftSide)
);
console.log('multi-Bb Pu rules', cand.length);
for (const r of cand.slice(0, 40)) {
  if (checkInferenceRules(S1, mid1a, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match) {
    console.log('FOUND', r.id, r.leftSide, '↔', r.rightSide);
  }
}
