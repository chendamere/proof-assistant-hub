import { just, fingerprint as fp, ensure, stepsFor, hypFor, Hyp } from './ch27-lab';
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  const tok = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    tok.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tok.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(tok.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tok.get(k)!);
  return { drop: drop.map(kk), add: add.map(kk) };
}

function classify(thm: number, part: 'base' | 'then' | 'flat', idx = 0) {
  const hyp: Hyp = part === 'then' ? hypFor(thm, idx) : null;
  const steps = part === 'flat' ? stepsFor(thm, 'flat') : stepsFor(thm, part, idx);
  console.log(`\n=== ${thm} ${part} p${idx} ===`);
  for (let i = 0; i + 1 < steps.length; i++) {
    if (just(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
    const A = split(steps[i]!),
      B = split(steps[i + 1]!);
    const d = msDiff(A, B);
    const hasIs = A.some((x) => /^IsCpo\(/.test(x)) || B.some((x) => /^IsCpo\(/.test(x));
    const ind = d.drop.length === 0 && d.add.length === 0;
    console.log(
      ` FAIL ${i} drop=${d.drop.join(';')} add=${d.add.join(';')} reorder=${ind} IsCpo=${hasIs} indReorder=${ind && matchesIndependentItemReorder(ensure(steps[i]!), ensure(steps[i + 1]!))}`
    );
  }
}

classify(80, 'base', 0);
classify(80, 'then', 0);
classify(80, 'base', 1);
classify(80, 'then', 1);
classify(81, 'base', 0);
classify(81, 'then', 0);
classify(82, 'flat');
classify(83, 'base', 0);
classify(83, 'then', 0);
