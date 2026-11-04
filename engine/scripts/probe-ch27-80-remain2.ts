import { just, ensure, fingerprint as fp, stepsFor, hypFor, dumpFails } from './ch27-lab';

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

console.log('=== current dumps ===');
dumpFails(80, 'base', 0);
dumpFails(80, 'then', 0);
dumpFails(80, 'base', 1);
try {
  dumpFails(80, 'then', 1);
} catch {}

const steps = stepsFor(80, 'base');
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(80, steps[i]!, steps[i + 1]!, null)) fails.push(i);
}
console.log('\nbase0 fails', fails);
for (const i of fails) {
  console.log(`\n--- ${i} ---`);
  console.log('L', split(steps[i]!).map(kk).join('|'));
  console.log('R', split(steps[i + 1]!).map(kk).join('|'));
  // try all adjacent from L
  const A = split(steps[i]!);
  let any = 0;
  for (let j = 0; j + 1 < A.length; j++) {
    const n = A.slice();
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    if (just(80, steps[i]!, join(n), null)) {
      any++;
      console.log('  ok swap', j, just(80, steps[i]!, join(n), null));
    }
  }
  console.log('  working swaps', any);
}
