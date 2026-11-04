import { stepsFor, just, ensure, fingerprint as fp } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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

const steps = stepsFor(38, 'base');
// find fails
for (let i = 0; i + 1 < steps.length; i++) {
  if (!hop(steps[i]!, steps[i + 1]!)) {
    const A = split(steps[i]!), B = split(steps[i + 1]!);
    const ca = new Map<string, number>(), cb = new Map<string, number>();
    A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
    B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
    const drop: string[] = [], add: string[] = [];
    for (const [k, n] of ca) {
      const d = n - (cb.get(k) ?? 0);
      for (let t = 0; t < d; t++) drop.push(k);
    }
    for (const [k, n] of cb) {
      const d = n - (ca.get(k) ?? 0);
      for (let t = 0; t < d; t++) add.push(k);
    }
    console.log('FAIL', i);
    console.log('  drop', drop);
    console.log('  add', add);
    console.log('  L', steps[i]);
    console.log('  R', steps[i + 1]);
  }
}
