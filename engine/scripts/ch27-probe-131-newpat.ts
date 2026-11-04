import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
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
console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));

// rcpo-52: Is ↔ Rcpo (∼ null style?)
t(
  'rcpo-52 Is|Rcpo → Is (drop Rcpo)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),'
);
t(
  'rcpo-52 restore',
  ',IsCpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'rcpo-52 Is(r1)|Rcpo(r1) drop',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),'
);
t(
  'rcpo-52 restore r1',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);

// With extras after
t(
  'drop Rcpo(r1) with Cpo10 after via rcpo-52',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'drop Rcpo(r1) from L fragment: Is(r1)|Cpo|rOn|Rcpo(r1)|...',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// Derive r1 nPu via null-comparison / IsCpo properties
t(
  'Is(r1) soft → r1 nPu?',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,'
);
t(
  'Is(r1)|Rcpo → add r1 nPu (line 67 reverse expand needs nPu already)',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'null-comparison add nPu',
  ',r_1 \\On,',
  ',r_1 \\nPu,r_1 \\On,'
);
t(
  'null-comp 44 style',
  ',r_10 \\Pu,r_1 \\Pc r_10,',
  ',r_10 \\Pu,r_1 \\nPu,r_1 \\Pc r_10,'
);
t(
  'IsCpo property → nPu',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),'
);
t(
  'undup then convert?',
  ',i \\nPu,i \\nPu,',
  ',i \\nPu,r_1 \\nPu,'
);

// After drop Rcpo(r1): reorder Cpo|rOn|r1On away, re-add
t(
  'without Rcpo(r1): drop Cpo|rOn|r1On somehow',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'Cpo|rOn|r1On → nothing with Is',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,',
  ',IsCpo(r_1;r),'
);

// Park Is past Rcpo(r1), drop with Pu
t(
  'Is(r1) past Rcpo(r1) with Cpo between? Is|Cpo|rOn|Rcpo',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),IsCpo(r_1;r),'
);
t(
  'Is past Rcpo contiguous',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',Rcpo(r_1;r),IsCpo(r_1;r),'
);
t(
  'drop Rcpo with r10 Pu at Is(i)|Pu|Rcpo(i) then free reorder of r1 side',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(i;r_10),r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
