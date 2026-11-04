import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const path = [
  // start (step 27)
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // D1
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  // D2
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  // fold!
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // B7/B8 style bubble IsCpo
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),', // same - need B7 from different start
];

const tests: Array<[string, string, string]> = [
  [
    'fold from D2',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fold from D2 keep iOn dropped only',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // after fold B8:
  [
    'B8 from fold',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  // then continue like TeX 462-467 with known finals
  [
    't462',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    't463',
    ',IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    't464',
    ',IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,i \\nPu,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin1a',
    ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin1b',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin2a',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin2b',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // Does D2 need Cpo,rOn contiguous with iOn,Rcpo(i)? Check if IsCpo,Rcpo(j) between rOn and iOn blocks fold
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');

// Full candidate path
const full = [
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];
console.log('\\n--- full path ---');
const failAt = checkPath(T, full, true, hyp);
console.log('failAt', failAt);
