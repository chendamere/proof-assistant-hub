import { just, ensure, stepsFor, fingerprint as fp } from './ch27-lab';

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

// Use current (possibly patched) steps
const steps = stepsFor(80, 'base');
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(80, steps[i]!, steps[i + 1]!, null)) fails.push(i);
}
console.log('fails', fails);

for (const i of fails) {
  const L = steps[i]!,
    R = steps[i + 1]!;
  console.log('\n===', i, '===');
  console.log('L', split(L).map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));

  // Try replace nPc subject
  const A = split(L);
  if (A.some((x) => kk(x) === 'r_1\\nPcr') && split(R).some((x) => kk(x) === 'r_10\\nPcr')) {
    const n = A.slice();
    const idx = n.findIndex((x) => kk(x) === 'r_1\\nPcr');
    n[idx] = 'r_10 \\nPc r';
    console.log('replace nPc', just(80, L, join(n), null) ?? 'FAIL');
  }

  // Drop Ps: try 193 reverse then 196
  if (A.some((x) => /\\Ps/.test(x) && !/\\nPs/.test(x)) && !split(R).some((x) => kk(x) === 'r_1\\Psr_10')) {
    // Path: drop Pc via 193rev (need Ps), then 196 Ps->Pc
    const iPc = A.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
    const iPs = A.findIndex((x) => kk(x) === 'r_1\\Psr_10');
    if (iPc >= 0 && iPs >= 0) {
      const n = A.slice();
      n.splice(iPc, 1);
      console.log('drop Pc (193rev?)', just(80, L, join(n), null) ?? 'FAIL');
      if (just(80, L, join(n), null)) {
        const B = split(join(n));
        // need Pu Pu Ps for 196
        const iPs2 = B.findIndex((x) => kk(x) === 'r_1\\Psr_10');
        B[iPs2] = 'r_1 \\Pc r_10';
        console.log('196 Ps->Pc', just(80, join(n), join(B), null) ?? 'FAIL');
      }
    }
    // direct drop Ps
    {
      const n = A.slice();
      const iPs = n.findIndex((x) => kk(x) === 'r_1\\Psr_10');
      n.splice(iPs, 1);
      console.log('direct drop Ps', just(80, L, join(n), null) ?? 'FAIL');
    }
  }
}
