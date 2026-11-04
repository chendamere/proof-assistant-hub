import { stepsFor, fingerprint as fp, ensure, just, hypFor } from './ch27-lab';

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
const steps = stepsFor(81, 'then', 1).map(fp);
const hyp = hypFor(81, 1);

console.log('steps with r1 nPu / i nPu / r1 Pu:');
for (let i = 0; i < steps.length; i++) {
  const toks = split(steps[i]!);
  const hit = toks.filter((x) => /r_1\\nPu|r_1\\Pu|i\\nPu|i\\Pu/.test(kk(x)));
  if (hit.length) console.log(i, hit.map(kk).join(', '));
}

// fails summary
console.log('\nFails:');
for (let i = 0; i < steps.length - 1; i++) {
  if (!just(81, steps[i]!, steps[i + 1]!, hyp)) {
    console.log(i, '→', i + 1);
    console.log(' L', split(steps[i]!).map(kk).join(' | '));
    console.log(' R', split(steps[i + 1]!).map(kk).join(' | '));
  }
}

// Rcpo(r1) ↔ r1 On probe with different left contexts
console.log('\nRcpo↔r1On contexts:');
const pairs: [string, string, string][] = [
  ['bare', ',Rcpo(r_1;r),r_1 \\On,', ',r_1 \\On,Rcpo(r_1;r),'],
  ['after rOn', ',r \\On,Rcpo(r_1;r),r_1 \\On,', ',r \\On,r_1 \\On,Rcpo(r_1;r),'],
  ['after Cpo rOn', ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,', ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'],
  ['with Is', ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,', ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'],
  ['with nPu', ',r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,', ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'],
];
for (const [n, a, b] of pairs) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// rcpo-12 style: IsCpo ↔ On
console.log(
  'Is(r1)↔r1On',
  just(81, ',IsCpo(r_1;r),r_1 \\On,', ',r_1 \\On,IsCpo(r_1;r),', hyp) ?? 'null'
);
console.log(
  'r1On past Cpo with Is before',
  just(
    81,
    ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
    ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Move Is(r1) next to r1On, swap, bring back
console.log(
  'Is past Cpo',
  just(81, ',IsCpo(r_1;r),Cpo(r),', ',Cpo(r),IsCpo(r_1;r),', hyp) ?? 'null'
);
