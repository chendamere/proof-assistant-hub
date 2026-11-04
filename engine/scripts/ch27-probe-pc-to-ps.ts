import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t(
  'Pc→Ps with both Pus',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),'
);
t(
  'Pc→Ps with only r10 Pu',
  ',r_10 \\Pu,r_1 \\Pc r_10,',
  ',r_10 \\Pu,r_1 \\Ps r_10,'
);
t(
  'Pc→Ps with only r1 Pu',
  ',r_1 \\Pu,r_1 \\Pc r_10,',
  ',r_1 \\Pu,r_1 \\Ps r_10,'
);
t(
  'Ps→Pc reverse with both Pus',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,'
);

// Need r1 Pu. We have r10 Pu. Chicken-egg for transfer.
// From 1030: start has r1 Pu already in base. Our thenp1 has r10 Pu only.
// Get r1 Pu via unfold path: Is(r1)→nPc|rPu, then need r1 Ps r to transfer rPu→r1Pu

t(
  'add r1 Ps r?',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\nPc r,r \\Pu,'
);
t(
  'nPc implies Ps?',
  ',r_1 \\nPc r,',
  ',r_1 \\Ps r,r_1 \\nPc r,'
);

// Or: use i nPu transfer to r1 with i Ps r1 - still need Ps
// Can In Ps i + something give i Ps r1 via chain?
t(
  'In Ps i, i Ps? identical?',
  ',\\In \\Ps i,i \\nPu,',
  ',\\In \\Ps i,i \\Ps i,i \\nPu,'
);

// Check if we can temporarily get r1 Pu via rcpo-3 on a constructed Is(r1)|Rcpo(r1) after parking
// Earlier bare failed — try matchesDerived / exact library id
t(
  'rcpo-3 sim vs ru',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),'
);
t(
  'rcpo-3 with r as second: Is(r1;r)|r Pu|Rcpo?',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);

// From L, unfold Is(r1), get r Pu, try to make r1 Pu
const L = fp(stepsFor(81, 'then', 1)[131]!);
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let d = 0,
    st = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') d--;
    else if (s[i] === ',' && d === 0) {
      const p = s.slice(st, i).trim();
      if (p) items.push(p);
      st = i + 1;
    }
  }
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
{
  const A = split(L);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const n = [...A];
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  const nxt = ',' + n.join(',') + ',';
  console.log('unfold in L', just(81, L, nxt, hyp) ?? 'null');
}
