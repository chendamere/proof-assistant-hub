/**
 * Whole-proof checking. A proof is complete only when every step is justified by
 * rules available before the theorem and the chains connect the two sides of the
 * theorem itself. For induction, the base case, hypothesis and step must follow
 * one of the book's induction axioms.
 */

import { Justification, Prover, justify } from './chain';
import { RuleSet, StrictRule } from './kernel';
import { Atom, Seq, atom, expandSides, parse, same, show } from './syntax';

export interface Eq {
  left: string;
  right: string;
}
export interface InductionProof {
  base: string[];
  hypothesis: Eq | null;
  then: string[];
  conclusion?: Eq | null;
}
export interface InductionSchema {
  filename: string;
  /** Number of statements in the chapter before this axiom. */
  after?: number;
  title: string;
  base: Eq;
  stepIf: Eq;
  stepThen: Eq;
  conclusion: Eq;
}

export interface Obligation {
  left: string;
  right: string;
  /** Index of the written step this belongs to, or -1 for a link to the statement. */
  step: number;
  part: string;
  hypothesis: Eq | null;
  /** Set when the obligation cannot hold, whatever the rules. */
  invalid?: string;
}

const isEmpty = (s: string) => s.replace(/[\s,]/g, '') === '';

/** A "," between two steps separates independent chains. */
export function chains(steps: string[]): { start: number; steps: string[] }[] {
  const out: { start: number; steps: string[] }[] = [];
  let cur: string[] = [];
  let start = 0;
  steps.forEach((s, i) => {
    if (isEmpty(s) && i > 0 && i < steps.length - 1) {
      if (cur.length) out.push({ start, steps: cur });
      cur = [];
      start = i + 1;
    } else cur.push(s);
  });
  if (cur.length) out.push({ start, steps: cur });
  return out;
}

const canon = (s: string) => {
  const p = parse(s);
  return p ? show(p) : s;
};
const sides = (e: Eq): Eq => {
  const [left, right] = expandSides(e.left, e.right);
  return { left, right };
};
const overlap = (a: string, b: string) => {
  const x = new Set((parse(a) ?? []).map((i) => i.s));
  return (parse(b) ?? []).filter((i) => x.has(i.s)).length;
};

/** Obligations tying a chain's ends to a statement, in whichever direction fits. */
function ends(chain: string[], target: Eq, part: string, hypothesis: Eq | null): Obligation[] {
  const t = sides(target);
  const a = chain[0]!, b = chain[chain.length - 1]!;
  const [ca, cb, cl, cr] = [a, b, t.left, t.right].map(canon);
  if ((ca === cl && cb === cr) || (ca === cr && cb === cl)) return [];
  const fwd = (ca === cl ? 100 : 0) + (cb === cr ? 100 : 0) + overlap(a, t.left) + overlap(b, t.right);
  const rev = (ca === cr ? 100 : 0) + (cb === cl ? 100 : 0) + overlap(a, t.right) + overlap(b, t.left);
  const [l, r] = rev > fwd ? [t.right, t.left] : [t.left, t.right];
  const out: Obligation[] = [];
  if (canon(l) !== ca) out.push({ left: l, right: a, step: -1, part: part + ' start', hypothesis });
  if (canon(r) !== cb) out.push({ left: b, right: r, step: -1, part: part + ' end', hypothesis });
  return out;
}

function written(steps: string[], part: string, hypothesis: Eq | null, offset = 0): Obligation[] {
  return chains(steps).flatMap((c) => c.steps.slice(1).map((right, i) => ({ left: c.steps[i]!, right, step: offset + c.start + i, part, hypothesis })));
}

const invalid = (part: string, why: string): Obligation[] => [{ left: ',', right: ',', step: -1, part, hypothesis: null, invalid: why }];

function prefix(e: string, v: string): Seq {
  return (parse(e, true) ?? []).filter((x): x is Atom => x.k === 'a').map((x) => atom(x.op, x.a.map((w) => (w[0] === '\\' ? w : v))));
}

/** Find the induction axiom and variable a hypothesis instantiates. */
function instantiate(h: Eq, schemas: InductionSchema[]): { schema: InductionSchema; v: string } | null {
  const H = parse(h.left) ?? [];
  for (const schema of schemas) {
    const flag = (parse(schema.stepIf.left, true) ?? []).find((x): x is Atom => x.k === 'a');
    if (!flag) continue;
    const hit = H.find((x): x is Atom => x.k === 'a' && x.op === flag.op && x.a[0] === flag.a[0]);
    if (hit) return { schema, v: hit.a[1]! };
  }
  return null;
}

export function splitStatement(stmt: string): { premise: Eq | null; goal: Eq } | null {
  const i = stmt.indexOf('⟺');
  if (i < 0) return null;
  const left = stmt.slice(0, i), rest = stmt.slice(i + 1);
  const ri = rest.search(/\\Ri\b/);
  if (ri < 0) return { premise: null, goal: { left, right: rest } };
  const [cl, cr] = rest.slice(ri + 3).split(/\\Rq\b/);
  if (cr === undefined) return null;
  return { premise: { left, right: rest.slice(0, ri) }, goal: { left: cl!, right: cr } };
}

/** Everything that must be justified for `stmt` to count as proved. */
export function obligations(stmt: string, steps: string[], proofs: InductionProof[] | undefined, schemas: InductionSchema[]): Obligation[] {
  const st = splitStatement(stmt);
  if (!st) return invalid('statement', 'Unreadable statement');
  const out: Obligation[] = [];
  if (proofs?.length) {
    let offset = 0;
    proofs.forEach((p, n) => {
      const tag = proofs.length > 1 ? `${n + 1}:` : '';
      const h = p.hypothesis?.left && p.hypothesis.right ? p.hypothesis : null;
      out.push(...written(p.base, tag + 'base', null, offset));
      offset += Math.max(0, p.base.length - 1);
      out.push(...written(p.then, tag + 'then', h, offset));
      offset += Math.max(0, p.then.length - 1);
      if (!h || p.then.length < 2) return void out.push(...invalid(tag + 'then', 'Missing hypothesis or step'));
      if (chains(p.then).length > 1 || chains(p.base).length > 1) return void out.push(...invalid(tag + 'then', 'The chain is broken into separate parts'));
      if (st.premise) {
        const a = sides(st.premise), b = sides(h);
        if (canon(a.left) !== canon(b.left) || canon(a.right) !== canon(b.right)) out.push(...invalid(tag + 'premise', 'The assumed premise differs from the statement'));
        out.push(...ends(p.then, st.goal, tag + 'then', h));
        return;
      }
      if (p.base.length < 2) return void out.push(...invalid(tag + 'base', 'Missing base case'));
      const inst = instantiate(h, schemas);
      if (!inst) return void out.push(...invalid(tag + 'hypothesis', 'The hypothesis matches no earlier induction axiom'));
      const g = sides(st.goal);
      const G = [parse(g.left), parse(g.right)];
      if (!G[0] || !G[1]) return void out.push(...invalid('statement', 'Unreadable statement'));
      const form = (e: Eq, flip: boolean): Eq => {
        const [l, r] = flip ? [G[1]!, G[0]!] : [G[0]!, G[1]!];
        return { left: show([...prefix(e.left, inst.v), ...l]), right: show([...prefix(e.right, inst.v), ...r]) };
      };
      const f0 = form(inst.schema.stepIf, false), f1 = form(inst.schema.stepIf, true);
      const hs = sides(h);
      const score = (f: Eq) => (canon(f.left) === canon(hs.left) ? 100 : 0) + (canon(f.right) === canon(hs.right) ? 100 : 0) + overlap(f.left, hs.left) + overlap(f.right, hs.right);
      const flip = score(f1) > score(f0);
      const want = flip ? f1 : f0;
      // The hypothesis may be written in another order, but must say the same thing.
      if (canon(want.left) !== canon(hs.left)) out.push({ left: want.left, right: hs.left, step: -1, part: tag + 'hypothesis', hypothesis: null });
      if (canon(want.right) !== canon(hs.right)) out.push({ left: want.right, right: hs.right, step: -1, part: tag + 'hypothesis', hypothesis: null });
      out.push(...ends(p.base, form(inst.schema.base, flip), tag + 'base', null));
      out.push(...ends(p.then, form(inst.schema.stepThen, flip), tag + 'then', h));
    });
    return out;
  }
  const cs = chains(steps);
  if (!cs.some((c) => c.steps.length >= 2)) return [];
  if (st.premise) return invalid('premise', 'A hypothetical statement needs its premise');
  out.push(...written(steps, 'proof', null));
  for (const c of cs) out.push(...ends(c.steps, st.goal, 'proof', null));
  return out;
}

export const HYPOTHESIS_ID = 'hypothesis';
export const hypothesisRule = (h: Eq): StrictRule => ({ id: HYPOTHESIS_ID, leftSide: h.left, rightSide: h.right });

export class ProofChecker {
  private base: Prover;
  private withHyp = new Map<string, Prover>();
  constructor(readonly rules: StrictRule[], readonly ms = 1500, readonly wide = false) {
    this.base = new Prover(new RuleSet(rules));
  }
  prover(h: Eq | null): Prover {
    if (!h) return this.base;
    const k = h.left + '\n' + h.right;
    let p = this.withHyp.get(k);
    if (!p) this.withHyp.set(k, (p = new Prover(new RuleSet([hypothesisRule(h), ...this.rules]))));
    return p;
  }
  check(o: Obligation): Justification {
    if (o.invalid) return { ok: false, steps: [], reason: o.invalid };
    return justify(o.left, o.right, this.prover(o.hypothesis), this.ms, this.wide);
  }
}

export function sameCode(a: string, b: string): boolean {
  const x = parse(a), y = parse(b);
  return !!x && !!y && same(x, y);
}

export interface ProofResult {
  complete: boolean;
  results: { o: Obligation; r: Justification }[];
}

/**
 * Check one proof. When a step needs a rule whose own proof is incomplete, the
 * step is retried without such rules and otherwise fails.
 */
export function checkProof(obs: Obligation[], rules: StrictRule[], incomplete: Set<string>, ms = 1500, wide = false): ProofResult {
  const usable = rules.filter((r) => !incomplete.has(r.id));
  const strict = new ProofChecker(usable, ms, wide);
  let loose: ProofChecker | null = null;
  // Once a proof has clearly failed, stop spending long searches on its remaining steps.
  let misses = 0;
  let quick: ProofChecker | null = null;
  const results = obs.map((o) => {
    if (misses >= 3) {
      quick ??= new ProofChecker(usable, 50);
      return { o, r: quick.check(o) };
    }
    let r = strict.check(o);
    if (!r.ok && !o.invalid && usable.length < rules.length) {
      loose ??= new ProofChecker(rules, Math.min(ms, 300));
      const alt = loose.check(o);
      if (alt.ok) {
        const need = [...new Set(alt.steps.map((s) => s.ruleId).filter((id) => incomplete.has(id)))];
        if (need.length) r = { ok: false, steps: [], reason: `Depends on an unproved theorem: ${need.join(', ')}` };
      }
    }
    if (!r.ok) misses++;
    return { o, r };
  });
  return { complete: results.length > 0 && results.every((x) => x.r.ok), results };
}

/** Induction axioms stated before position `pos`. */
export function schemasBefore(schemas: InductionSchema[], pos: number, posOf: (key: string) => number): InductionSchema[] {
  return schemas.filter((s) => s.base && s.stepIf && s.stepThen && posOf(`${s.filename}::${s.after ?? 0}`) < pos);
}

/** Outcome of the last full run, keyed "chapter::number". */
export interface ProofStatusFile {
  complete: string[];
  /** Number of unjustified steps per incomplete theorem. */
  incomplete: Record<string, number>;
}
