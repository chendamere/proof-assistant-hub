import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);

console.log('Ps tokens in then1:');
for (let i = 0; i < steps.length; i++) {
  const ps = split(steps[i]!).filter((x) => /\\P[sn]/.test(x) || /\\In/.test(x));
  if (ps.length) console.log(i, ps.map(kk).join(', '));
}

function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Park i nPu right past Cpo to allow Is↔Cpo
t(
  'nPu past Is(r1)',
  ',i \\nPu,IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),i \\nPu,Cpo(r),'
);
t(
  'nPu past Cpo',
  ',IsCpo(r_1;r),i \\nPu,Cpo(r),',
  ',IsCpo(r_1;r),Cpo(r),i \\nPu,'
);
t(
  'then Is↔Cpo with nPu after Cpo',
  ',IsCpo(r_1;r),Cpo(r),i \\nPu,',
  ',Cpo(r),IsCpo(r_1;r),i \\nPu,'
);
t(
  'nPu past Is in full-ish',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),i \\nPu,Cpo(r),'
);

// In past things
t(
  'In past i nPu',
  ',\\In \\Ps i,i \\nPu,',
  ',i \\nPu,\\In \\Ps i,'
);

// Create i Ps r1 from In Ps i + r1?
t(
  'In Ps split',
  ',\\In \\Ps i,r_1 \\Pc r_10,',
  ',\\In \\Ps i,i \\Ps r_1,r_1 \\Pc r_10,'
);

// connectivity 196/193?
t(
  'gradual In',
  ',\\In \\Ps i,',
  ',\\In \\Ps r_1,r_1 \\Ps i,'
);
t(
  'gradual to r1',
  ',\\In \\Ps i,r_1 \\On,',
  ',\\In \\Ps r_1,r_1 \\On,'
);
