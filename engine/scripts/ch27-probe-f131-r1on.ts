import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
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

// After r1On past Cpo10: Cpo|rOn|Rcpo|r1On|Cpo10|r10On
t(
  'Rcpo past r1On',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'Rcpo(r1) past Cpo10|r10On first from L-like',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\On,'
);
t(
  'then r1On left? already after Rcpo. Want r1On before Rcpo: Cpo|rOn|Cpo10|r10On|r1On|Rcpo wait',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'r1On past Rcpo when Cpo10 left of Rcpo',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'drop Rcpo(r1) with r1 Pu',
  ',r_1 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pu,'
);
t(
  'add r1 Pu via rcpo-3 Is(r1)|Pu|Rcpo(r1)',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),'
);
t(
  'add r1 Pu via Is(r1)|r10Pu|Rcpo(r1)? wrong pu',
  ',IsCpo(r_1;r),r_10 \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),'
);

// Hard r10 nPu / r1 nPu creation
t(
  'undup from double nPc?',
  ',r_10 \\nPc r,r_10 \\nPc r,',
  ',r_10 \\nPc r,'
);
t(
  'nPc + Pu → something nPu?',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\nPu,'
);
t(
  'Is unfold then?',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',r_1 \\nPc r,r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,'
);

// i Ps r1 from connectivity?
t(
  'In Ps i + i On → i Ps?',
  ',\\In \\Ps i,i \\On,i \\nPu,',
  ',\\In \\Ps i,i \\On,i \\nPu,i \\Ps r_1,'
);
t(
  'from Pc: r1 Pc r10 with i?',
  ',i \\nPu,r_1 \\Pc r_10,IsCpo(i;r),',
  ',i \\nPu,i \\Ps r_1,r_1 \\Pc r_10,IsCpo(i;r),'
);
t(
  'nsijn style i On + something',
  ',i \\On,\\In \\Ps i,',
  ',i \\On,\\In \\Ps i,i \\Ps r_1,'
);

// Check hyp for useful items
const steps = stepsFor(81, 'then', 1);
console.log('hyp', hypFor(81, 1));
