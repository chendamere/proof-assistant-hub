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

const L1 = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const R1 = ensure(
  ',i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,\\Blb{i \\Ps j}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,},'
);

// Push atoms into Blb one by one from the right (identical Blb distribute)
const seq = [
  ensure(
    ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,\\Blb{i \\Ps j}{,t_2 \\Os,}{,t_2 \\Os,},'
  ),
  ensure(
    ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,\\Blb{i \\Ps j}{,t_2 \\Pc n,t_2 \\Os,}{,t_2 \\Pc n,t_2 \\Os,},'
  ),
  ensure(
    ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,\\Blb{i \\Ps j}{,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,}{,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,},'
  ),
  ensure(
    ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,\\Blb{i \\Ps j}{,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,}{,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,},'
  ),
];
let cur = L1;
for (const s of seq) {
  const r = j(cur, s);
  console.log(r ?? 'FAIL');
  if (!r) break;
  cur = s;
}

// List short Blb{i Ps} distribute rules
console.log('\n--- Blb Ps distribute ---');
for (const r of prior) {
  if (
    (/\\Blb\{if\(i \\Ps/.test(r.leftSide) || /\\Blb\{i \\Ps/.test(r.leftSide)) &&
    r.leftSide.length < 100
  ) {
    console.log(r.id, '|', r.leftSide.trim(), '↔', r.rightSide.trim());
  }
}

// Ob past release / connectivity
console.log('\n--- Ob swaps ---');
for (const r of prior) {
  const L = r.leftSide;
  if (L.length > 55) continue;
  if (/\\Ob/.test(L) && (/\\Os/.test(L) || /\\Pc/.test(L) || /\\Ob/.test(L))) {
    if ((L.match(/\\Ob/g) || []).length >= 1) {
      if (/\\Os|\\Pc/.test(L)) console.log(r.id, '|', L.trim(), '↔', r.rightSide.trim());
    }
  }
}

// From book step after s1 - maybe they use equiv-code-dist style for Blb empty arms
const emptyBlbDist = prior.find((r) =>
  /m \\Os, \\Blb\{if\(i \\Ps/.test(r.leftSide) || /m \\Os, \\Blb\{i \\Ps/.test(r.leftSide)
);
console.log('\nos+blb', emptyBlbDist?.id, emptyBlbDist?.leftSide);

// Try connectivity/identical Os into Blb
const t = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{i \\Ps j}{,}{,},'
);
const u = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,\\Blb{i \\Ps j}{,t_2 \\Os,}{,t_2 \\Os,},'
);
console.log('\nOs into Blb', j(t, u));
const v = ensure(
  ',i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,\\Blb{i \\Ps j}{,t_2 \\Pc n,}{,t_2 \\Pc n,},t_2 \\Os,'
);
console.log('Pc before Os into?', j(t, v));
