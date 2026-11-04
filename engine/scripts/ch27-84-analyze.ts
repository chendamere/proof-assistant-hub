/**
 * Summarize thm 84 base/then fail diffs for mid-path planning.
 */
import { stepsFor, hypFor, just, fingerprint as fp, ensure } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');

function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  const ta = new Map<string, string>(),
    tb = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    ta.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tb.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(ta.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tb.get(k)!);
  return { drop, add };
}

function analyze(part: 'base' | 'then') {
  const steps = stepsFor(84, part).map(fp);
  const hyp = part === 'then' ? hypFor(84) : null;
  console.log(`\n=== ${part} n=${steps.length} ===`);
  for (let i = 0; i < steps.length - 1; i++) {
    if (just(84, steps[i]!, steps[i + 1]!, hyp)) continue;
    const d = msDiff(split(steps[i]!), split(steps[i + 1]!));
    console.log(`FAIL ${i}->${i + 1}`);
    console.log('  drop', d.drop.map(kk).join(' | ') || '(none)');
    console.log('  add ', d.add.map(kk).join(' | ') || '(none)');
    console.log('  |L|=', split(steps[i]!).length, '|R|=', split(steps[i + 1]!).length);
  }
}

analyze('base');
analyze('then');
