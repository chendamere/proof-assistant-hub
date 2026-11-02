import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import {
  matchesCommonArmFactor,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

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

// s2: distribute Pc into Bb
const L2 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},');
const R2 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');
console.log('s2', j(L2, R2));
console.log('s2 commonArm', matchesCommonArmFactor(L2, R2));
// mid: via swap into branch?
const swapPcBb = prior.filter(
  (r) =>
    (r.leftSide.includes('\\Pc') && r.leftSide.includes('\\Bb')) ||
    (r.leftSide.includes('\\Pc') && r.leftSide.includes('\\Blb'))
);
console.log(
  'Pc+Bb rules',
  swapPcBb.slice(0, 20).map((r) => r.id + ' | ' + r.leftSide + ' ↔ ' + r.rightSide)
);

// try mid via empty false arm first
const m2a = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,i \\Pc j,},');
const m2b = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');
console.log('L2→m2a', j(L2, m2a));
console.log('m2a→R2', j(m2a, R2));
console.log('L2→m2b', j(L2, m2b));

// Look for swap-connectivity-branch or similar
for (const r of prior) {
  if (
    /\\Pc/.test(r.leftSide) &&
    (/\\B[bl]b/.test(r.leftSide) || /\\B[bl]b/.test(r.rightSide)) &&
    r.leftSide.length < 100
  ) {
    console.log('cand', r.id, r.leftSide, '↔', r.rightSide);
  }
}

// s9
const L9 = ensure(
  ',\\Bb{i \\Pb j}{,i \\Oc i_0,i \\Ps i_0,i_0 \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
);
const R9 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Oc i_0,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},');
console.log('\ns9', j(L9, R9));
const m9a = ensure(
  ',\\Bb{i \\Pb j}{,i \\Oc i_0,i \\Ps i_0,i \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
); // subst Pc left via Ps
const m9b = ensure(
  ',\\Bb{i \\Pb j}{,i \\Oc i_0,i \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
); // drop Ps
const m9c = ensure(
  ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Oc i_0,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
); // bubble Pc left
console.log('L9→m9a', j(L9, m9a));
console.log('m9a→m9b', j(m9a, m9b));
console.log('m9b→m9c', j(m9b, m9c));
console.log('m9c→R9', j(m9c, R9));
// alt: drop Ps via copy-id first then subst
const m9d = ensure(
  ',\\Bb{i \\Pb j}{,i \\Oc i_0,i_0 \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
);
console.log('L9→m9d drop Ps', j(L9, m9d));
console.log('m9d→R9', j(m9d, R9));
const m9e = ensure(
  ',\\Bb{i \\Pb j}{,i \\Oc i_0,i \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'
);
console.log('m9d→m9e subst', j(m9d, m9e));
console.log('m9e→R9', j(m9e, R9));

// s12
const L12 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,\\Or,}{,i \\Pc j,},');
const R12 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{\\Or,}{,},');
// book R has Or in true arm - check exact
const R12b = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,\\Or,}{,},');
console.log('\ns12', j(L12, R12b), 'common', matchesCommonArmFactor(L12, R12b));
console.log('derived', matchesDerivedBbTransition(L12, R12b));
