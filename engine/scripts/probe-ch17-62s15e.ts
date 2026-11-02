import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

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
const pos = CO.indexOf('Tree_Order_Induction') * 100000 + 62;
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
function allHits(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  const hits: string[] = [];
  for (const rule of prior) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      hits.push(rule.id);
  }
  return hits;
}

const L = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_2,\\Or,i_1 \\Os,i_2 \\Os,');
const m1 = ensure(',i \\Oc i_1,i \\Oc i_2,\\Or,i_1 \\Os,i_2 \\Os,');
console.log('L→m1', j(L, m1), allHits(L, m1).slice(0, 5));

// Drop Oc next to Or via op-11
const d1 = ensure(',i \\Oc i_1,\\Or,i_1 \\Os,i_2 \\Os,'); // drop Oc2
const d2 = ensure(',\\Or,i_1 \\Os,i_2 \\Os,'); // drop Oc1
console.log('m1→d1', j(m1, d1), allHits(m1, d1).slice(0, 5));
console.log('d1→d2', j(d1, d2), allHits(d1, d2).slice(0, 5));

// From Or, Os — try anything to Or
const R = ensure(',\\Or,');
console.log('d2→R', j(d2, R), allHits(d2, R).slice(0, 10));
const d2a = ensure(',i_1 \\Os,\\Or,i_2 \\Os,');
const d2b = ensure(',\\Or,i_2 \\Os,');
const d2c = ensure(',i_2 \\Os,\\Or,');
console.log('d2→d2a', j(d2, d2a), allHits(d2, d2a).slice(0, 5));
console.log('d2a→d2b', j(d2a, d2b));
console.log('d2b→d2c', j(d2b, d2c));
console.log('d2c→R', j(d2c, R));

// Try rearrange Os left of Or BEFORE dropping Oc
const t1 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Os,\\Or,i_2 \\Os,');
const t2 = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Os,i_2 \\Os,\\Or,');
console.log('m1→t1 hits', allHits(m1, t1));
console.log('m1→t2 hits', allHits(m1, t2));

// Via expand error-release then cancel? Or → Os_x, Or then somehow
const x1 = ensure(',i_1 \\Os,\\Or,i_1 \\Os,i_2 \\Os,'); // expand on left of d2? from Or,Os1,Os2
console.log('d2→x1 expand', j(d2, x1), allHits(d2, x1).slice(0, 5));

// Full create sandwich path: move Os past Or by swap with Oc using multi-step
// m1: Oc1 Oc2 Or Os1 Os2
// swap Os1 left past Or? can't
// First swap Oc2 with... nothing

// Use create-copy to cancel without moving Or: need Oc adjacent Os
// Oc1, Os1 somewhere with Or elsewhere
const n1 = ensure(',i \\Oc i_1,i_1 \\Os,i \\Oc i_2,\\Or,i_2 \\Os,');
console.log('m1→n1 hits', allHits(m1, n1));
// stepwise bubble Os1 left: Oc1 Oc2 Or Os1 Os2 → Oc1 Oc2 Os1 Or Os2
// Is there ANY rule matching that single swap Or with Os?
console.log('Or/Os adjacent swap hits', allHits(
  ensure(',\\Or,i_1 \\Os,'),
  ensure(',i_1 \\Os,\\Or,')
));

// Maybe via Bb nested Or absorb?
const bb = ensure(',\\Bb{i \\Ps i_2}{,}{,\\Or,},i \\Oc i_1,i \\Oc i_2,i_1 \\Os,i_2 \\Os,');
console.log('L via Bb?', j(L, bb));
