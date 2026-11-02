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

// Full s1 path via rearrange then multi-push
const path = [
  ensure(',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  // bubble j nPu left
  ensure(',i \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\nPu,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  ensure(',i \\nPu,i \\Ob t_1,j \\nPu,t_1 \\Pc m,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  ensure(',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  // Ob t2 past Os then Pc via swap-subnode-release + connectivity-51
  ensure(',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\Ob t_2,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  ensure(',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  // reorder Pc/Os: want t1 Pc, t2 Pc, t1 Os, t2 Os
  ensure(',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'),
  // multi-push
  ensure(
    ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{i \\Ps j}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
  ),
];

for (let i = 0; i < path.length - 1; i++) {
  const r = j(path[i]!, path[i + 1]!);
  console.log(i, r ?? 'FAIL');
  if (!r) {
    console.log(' from', path[i]);
    console.log(' to  ', path[i + 1]);
    break;
  }
}

// Check reorder step: t1 Pc, t1 Os, t2 Pc, t2 Os → t1 Pc, t2 Pc, t1 Os, t2 Os
const x = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const y = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const y1 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_2 \\Os,t_1 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('\nreorder via Os swap?', j(x, y1), j(y1, y));
console.log('direct reorder', j(x, y));
