import { just, hypFor, checkPath } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

// From p2j we can reach:
// IsCpo(i), i nPu, Cpo, r On, IsCpo(j), In Ps, Rcpo(j), i On, Rcpo(i)
// Continue: move IsCpo(j), In Ps, Rcpo(j) left past Cpo/rOn to before nPu, then fold.

const tests: Array<[string, string, string]> = [
  [
    'a InPs past Rcpo(j) left? already left of iOn',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    'b IsCpo+Rcpo left of rOn via 8-spoirpor style',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'c from to442 success state continue Rcpo(j) to iOn',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'd InPs past Rcpo left of iOn block — move InPs left of Cpo',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    'e InPs left of rOn',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),\\In \\Ps i,r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'e2 Rcpo(j) past rOn when next to it',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),Rcpo(j;r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    'f Rcpo(j) past Cpo',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),Rcpo(j;r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    'g InPs left through Cpo block to join — fold ready?',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),',
  ],
  [
    'h move InPs right out past iOn to clear fold block',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,i \\On,\\In \\Ps i,Rcpo(i;r),',
  ],
  [
    'i fold with InPs after Rcpo(i)',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),\\In \\Ps i,',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),\\In \\Ps i,',
  ],
  [
    'j fold with InPs between iOn and Rcpo? no - test clear fold',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // Does fold allow extra atoms AFTER Rcpo(i)?
  [
    'k fold extras after',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'l fold with Rcpo(j) before nPu',
    ',IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),i \\nPu,Rcpo(i;r),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');

// Build full path from start(460) to fold-ready with Rcpo(j) before block
const full = [
  // start
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // bubble InPs right (r446a-d)
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // IsCpo left of iOn, then past InPs
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  // IsCpo past Cpo via spoirpor (to442)
  ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  // Rcpo(j) to iOn
  ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
];
console.log('\\n--- partial ---');
checkPath(T, full, true, hyp);
