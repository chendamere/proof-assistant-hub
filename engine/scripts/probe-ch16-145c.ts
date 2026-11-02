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

const start = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const R1 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{i \\Ps j}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);

// Bubble Ob t2 left past Os then Pc
const a = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\Ob t_2,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const b = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('start→a', j(start, a));
console.log('a→b', j(a, b));
console.log('start→b', j(start, b));

// Alternate: push Pc/Os into Blb first one at a time via Blb distribute rules
const p1 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,\\Blb{i \\Ps j}{,t_2 \\Os,}{,t_2 \\Os,},'
);
const p2 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,\\Blb{i \\Ps j}{,t_2 \\Pc n,t_2 \\Os,}{,t_2 \\Pc n,t_2 \\Os,},'
);
const p3 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\nPu,j \\Ob t_2,\\Blb{i \\Ps j}{,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,}{,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,},'
);
console.log('\npush Os', j(start.replace? L1fromExpand(): '', p1));

function L1fromExpand() {
  return ensure(
    ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
  );
}
const L1 = L1fromExpand();
console.log('L1→p1', j(L1, p1));
console.log('p1→p2', j(p1, p2));

// identical Blb distribute for Os, Pc, Ob
for (const r of prior.filter((x) => /\\Blb\{if\(i \\Ps/.test(x.leftSide) || /\\Blb\{i \\Ps/.test(x.leftSide))) {
  if (x.leftSide.length < 90) console.log('PsBlb', r.id, r.leftSide, '↔', r.rightSide);
}

// Try atomInto / commonArm with stepwise
const mid = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('\nstart→mid', j(start, mid));
console.log('mid→R1', j(mid, R1));

// Finer from start to mid
const s1 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\Ob t_2,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const s2 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const s3 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
console.log('start→s1', j(start, s1));
console.log('s1→s2', j(s1, s2));
console.log('s2→s3', j(s2, s3));
console.log('s3→R1', j(s3, R1));

// What swaps Ob past Os?
for (const r of prior) {
  if (/\\Ob/.test(r.leftSide) && /\\Os/.test(r.leftSide) && r.leftSide.length < 40) {
    console.log('ObOs', r.id, r.leftSide, '↔', r.rightSide);
  }
}
for (const r of prior) {
  if (/\\Ob/.test(r.leftSide) && /\\Pc/.test(r.leftSide) && r.leftSide.length < 45) {
    console.log('ObPc', r.id, r.leftSide, '↔', r.rightSide);
  }
}
