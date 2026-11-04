import { just, hypFor, stepsFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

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
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);

for (let i = 120; i <= 135; i++) {
  if (!steps[i]) continue;
  const j = i + 1 < steps.length ? just(81, steps[i]!, steps[i + 1]!, hyp) : 'END';
  console.log(`\n=== ${i} ${j ?? 'FAIL→'} ===`);
  console.log(split(steps[i]!).map(kk).join(' | '));
}

// Key: 127 has r10Pu, 128 folds Is consuming Pu. Can we go 127 → target-like without losing Pu?
const s127 = steps[127]!;
const s128 = steps[128]!;
const s131 = steps[131]!;
console.log('\n--- 127 full ---');
console.log(split(s127).map(kk).join(' | '));
console.log('--- 128 ---');
console.log(split(s128).map(kk).join(' | '));
console.log('--- 131 ---');
console.log(split(s131).map(kk).join(' | '));

// From 127, can we reorder to match 131 without folding Pu away?
console.log(
  '\n127→131 direct',
  just(81, s127, s131, hyp) ?? 'null'
);

// 127 tokens involving Is cluster
console.log('\n127 vs 131 multiset diff:');
function bag(s: string) {
  const m = new Map<string, number>();
  for (const x of split(s)) m.set(kk(x), (m.get(kk(x)) ?? 0) + 1);
  return m;
}
const b127 = bag(s127);
const b131 = bag(s131);
const keys = new Set([...b127.keys(), ...b131.keys()]);
for (const k of [...keys].sort()) {
  const a = b127.get(k) ?? 0;
  const b = b131.get(k) ?? 0;
  if (a !== b) console.log(`  ${k}: 127=${a} 131=${b}`);
}
