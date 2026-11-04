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
for (let i = 70; i < steps.length; i++) {
  const s = steps[i]!;
  const has = (t: string) => s.includes(t);
  console.log(
    i,
    'r1Pu', has('r_1 \\Pu') || has('r_1\\Pu'),
    'r2Pu', has('r_2 \\Pu') || has('r_2\\Pu'),
    'r10Pu', has('r_{10} \\Pu') || has('r_10 \\Pu') || has('r_10\\Pu'),
    'r20Pu', has('r_{20} \\Pu') || has('r_20 \\Pu') || has('r_20\\Pu'),
    'Cpo1', has('Cpo(r_1)'),
    'Cpo2', has('Cpo(r_2)'),
    'Cpo10', has('Cpo(r_10)') || has('Cpo(r_{10})'),
    'Cpo20', has('Cpo(r_20)') || has('Cpo(r_{20})'),
    'Ps', (s.match(/\\Ps/g)||[]).length,
    'Pc', (s.match(/\\Pc/g)||[]).length,
  );
  if (i + 1 < steps.length) {
    const j = hop(steps[i]!, steps[i + 1]!);
    if (!j) console.log('  FAIL->', i + 1);
    else console.log('  ', j);
  }
}

console.log('\n--- step 79 ---');
console.log(steps[79]);
console.log('\n--- step 80 ---');
console.log(steps[80]);
console.log('\n--- step 81 ---');
console.log(steps[81]);
