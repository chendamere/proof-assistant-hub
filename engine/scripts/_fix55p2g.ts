import { just, hypFor, fingerprint as fp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const tests: Array<[string, string, string]> = [
  [
    'A0 start',
    'KEEP',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'A1 Rcpo(j) left of IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
  ],
  [
    'A2 Rcpo(i) past IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
  [
    'A3 swap Rcpos',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),IsCpo(j;r),',
  ],
  [
    'A4 fold',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),IsCpo(j;r),',
  ],
  // after fold: bubble IsCpo left, then swap Rcpo for TeX target
  [
    'A5 IsCpo past Rcpo(j)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
  ],
  [
    'A6 IsCpo past Rcpo(i)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'A7 IsCpo past nPu',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ],
  // Need Rcpo(j),Rcpo(i) for TeX 462. Swap may fail — try via In Pn like earlier
  [
    'A8 swap via? direct',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  // Try swap Rcpo before IsCpo joins (after A4)
  [
    'B5 swap after fold before bubble',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
  [
    'B6 IsCpo past Rcpo(i) with Rcpo(j) first',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
  ],
  [
    'B7',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'B8',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  // Alt: from A1, move IsCpo right of Rcpo(i) then swap somehow
  [
    'C2 IsCpo past Rcpo(i) early',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
  // From start: IsCpo left of iOn, then Rcpo(j) left?
  [
    'D1 IsCpo left iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'D2 Rcpo(j) left of iOn?',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'D3 Rcpo(i) to iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'D4 Rcpo(i) left of IsCpo via D2 path',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),i \\On,',
  ],
  // In Pn swap trick for Rcpo after we have fold result with (i),(j)
  [
    'E1 to InPn',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'E1a',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'E1b',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'E1c',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
];
for (const [lab, a, b] of tests) {
  if (a === 'KEEP') {
    console.log(lab, fp(b));
    continue;
  }
  console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
}
