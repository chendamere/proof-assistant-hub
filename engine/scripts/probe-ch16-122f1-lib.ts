/** Shared helpers for probe-ch16-122f1-* scripts (theorem 122, flat:1). */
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

export const CHAPTER = 'Rules_of_Relationship_of_Subnode';
export const CO = [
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

export function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
export function fp(s: string) {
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

export const theoremPos = CO.indexOf(CHAPTER) * 100000 + 122;
export const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
export const prior = all.filter((r) => r.pos < theoremPos);
export const index = buildRuleIndex(prior, new Map());

export function loadFlat1(): string[] {
  const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
  const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::122::'))!;
  const chunks: string[][] = [[]];
  for (const st of table[key]!) {
    const n = normalizeSpacing(st);
    if (n === ',' || n === '') {
      if (chunks[chunks.length - 1]!.length) chunks.push([]);
      continue;
    }
    chunks[chunks.length - 1]!.push(st);
  }
  return chunks.filter((c) => c.length >= 2)[1]!;
}

/** Justify one hop: identity | derived | rule id | null. */
export function j(a0: string, b0: string): string | null {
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
/** Library-only (no derived, no identity). */
export function jLib(a0: string, b0: string): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

/** Book-style spacing, as inserted into TeX (\Rq, a, b, ...). */
export function bookBody(expr: string) {
  let body = normalizeSpacing(fromOperatorFirst(expr)).trim();
  if (!body.startsWith(',')) body = ',' + body;
  if (!body.endsWith(',')) body = body + ',';
  return body.replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',');
}

/** Mirror of verify-all-chapters.ts hop check on raw (book-formatted) strings. */
export function verifyHop(left: string, right: string): { lib: string | null; derived: boolean } {
  if (normalizeSpacing(left) === normalizeSpacing(right)) return { lib: 'IDENTITY(no-op!)', derived: false };
  for (const rule of getRulesForTransition(index, left, right)) {
    const result = checkInferenceRules(left, right, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (result.match && (result.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return { lib: rule.id, derived: false };
  }
  return { lib: null, derived: matchesDerivedBbTransition(left, right) };
}

/** Run a hand-written mid sequence; print each hop justification (library vs derived-only). */
export function runPath(name: string, seq: string[]): { ok: boolean; libOnly: boolean; rules: string[] } {
  console.log(`\n=== ${name} ===`);
  let ok = true;
  let libOnly = true;
  const rules: string[] = [];
  const book = seq.map(bookBody);
  for (let i = 0; i + 1 < book.length; i++) {
    const v = verifyHop(book[i]!, book[i + 1]!);
    let r: string | null = v.lib;
    if (!r && v.derived) {
      r = 'DERIVED-ONLY';
      libOnly = false;
    }
    console.log(`  m${i}->m${i + 1}: ${r ?? 'FAIL'}`);
    rules.push(r ?? 'FAIL');
    if (!r) ok = false;
  }
  console.log(`  ${name}: ${ok ? (libOnly ? 'ALL LIBRARY' : 'OK (uses derived)') : 'HAS FAILS'}`);
  if (ok) {
    const f = 'engine/scripts/out-122f1-mids.json';
    const all: Record<string, unknown> = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
    all[name] = { libOnly, hops: rules, mids: book };
    fs.writeFileSync(f, JSON.stringify(all, null, 1));
  }
  return { ok, libOnly, rules };
}
// ---- expression builders (comma-form bodies) ----
export const bb = (cond: string, t: string, f: string) => `\\Bb{${cond}}{,${t},}{,${f},}`;
export const A = `i \\Od s_1`;
export const B = `i \\Od s_2`;
export const C = `i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os`;
export const D = `i \\Ob t_2,\\Bb{t_2 \\Pc j}{,\\Ot s_2,}{,i \\Od s_2,},t_2 \\Os`;
export const IPU = 'i \\Pu';
export const TAIL = `\\Bb{s_1 \\Pu}{,s_2 \\Os,s_1 \\Os,\\Tc c_1,}{,\\Bb{s_2 \\Pu}{,s_2 \\Os,s_1 \\Os,\\Tc c_3,}{,s_2 \\Os,s_1 \\Os,\\Tc c_2,},}`;
export const E = (...parts: string[]) => ensure(',' + parts.join(',') + ',');


import { tcBindings } from '../src/inferenceRules/tcBindings';
/** Register a manual \Tc binding (runtime only) so a nested >=3-hole library rule can fire. */
export function bindHop(ruleId: string, a: string, b: string, bindings: Record<string, string>) {
  const r = prior.find((x) => x.id === ruleId)!;
  const entry = { ruleLeft: r.leftSide, ruleRight: r.rightSide, stepLeft: bookBody(a), stepRight: bookBody(b), bindings };
  tcBindings.push(entry);
  const f = 'engine/scripts/out-122f1-tcbindings.json';
  const all: Array<Record<string, unknown>> = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
  if (!all.some((e) => e.stepLeft === entry.stepLeft && e.stepRight === entry.stepRight)) all.push({ ruleId, ...entry });
  fs.writeFileSync(f, JSON.stringify(all, null, 1));
}



