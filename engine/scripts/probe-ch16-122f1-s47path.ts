/**
 * Build library mid-path for 47→48: factor common false-arm prefix out of nested Bb.
 */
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
function fp(s: string) {
  return ensure(s)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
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
const steps = chunks.filter((c) => c.length >= 2)[1]!;
const L = ensure(steps[47]!);
const R = ensure(steps[48]!);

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
  if (fp(A) === fp(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

// Hand-crafted mids for factoring sandwich1 out of false nested Bb
const m1 = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, \\Bb{i \\Pu}{, i \\Od s_2, }{, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }{, i \\Ob t_1, \\Bb{i \\Pu}{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Od s_2, }{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }, \\Bb{s_1 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_1, }{, \\Bb{s_2 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_3, }{, s_2 \\Os, s_1 \\Os, \\Tc c_2, }, },`
);
// After pulling Ob t1: false = i Ob t1, Bb{i Pu}{Bb..., t1 Os, i Od s2}{Bb..., t1 Os, sandwich2}
const m1b = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, \\Bb{i \\Pu}{, i \\Od s_2, }{, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }{, i \\Ob t_1, \\Bb{i \\Pu}{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Od s_2, }{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }, \\Bb{s_1 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_1, }{, \\Bb{s_2 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_3, }{, s_2 \\Os, s_1 \\Os, \\Tc c_2, }, },`
);

console.log('L→m1b', j(L, m1b));
console.log('L fp==m1b', fp(L) === fp(m1b));

// Simpler: check candidate rules for Ob pull
const null11 = prior.find((r) => r.id.includes('null-comparison-11'))!;
console.log('null11', null11.id, null11.leftSide, '↔', null11.rightSide);

// Try: after Ob pull from both arms of nested false Bb
const afterOb = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, \\Bb{i \\Pu}{, i \\Od s_2, }{, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }{, i \\Ob t_1, \\Bb{i \\Pu}{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Od s_2, }{, \\Bb{t_1 \\Pc j}{, \\Ot s_1, }{, i \\Od s_1, }, t_1 \\Os, i \\Ob t_2, \\Bb{t_2 \\Pc j}{, \\Ot s_2, }{, i \\Od s_2, }, t_2 \\Os, }, }, \\Bb{s_1 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_1, }{, \\Bb{s_2 \\Pu}{, s_2 \\Os, s_1 \\Os, \\Tc c_3, }{, s_2 \\Os, s_1 \\Os, \\Tc c_2, }, },`
);
console.log('L→afterOb', j(L, afterOb));
console.log('null11 check', checkInferenceRules(L, afterOb, null11.leftSide, null11.rightSide, { dagCache: index.dagCache }).match);
console.log('null11 rev', checkInferenceRules(L, afterOb, null11.rightSide, null11.leftSide, { dagCache: index.dagCache }).match);

// List null comparison 10-20
for (const r of prior.filter((x) => /null-comparison-(1[0-9]|2[0-5])-/.test(x.id))) {
  console.log(r.id, '::', r.leftSide, '↔', r.rightSide);
}
