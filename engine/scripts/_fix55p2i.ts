import { just, hypFor, checkPath } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const tests: Array<[string, string, string]> = [
  // walk Rcpo(i) left to i On
  [
    '1 Rcpo(j) left IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
  ],
  [
    '2 Rcpo(i) left of IsCpo (= past)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
  // can't swap A3. Try IsCpo further right then... already rightmost.
  // Move Rcpo(j) left of i On first (from after step 1 or from D path), leaving Rcpo(i) at i On
  [
    '3 from start: IsCpo left iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    '4 Rcpo(j) left iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  // Now Rcpo(i) at i On but IsCpo,Rcpo(j) between rOn and iOn — fold blocked.
  // Move IsCpo+Rcpo(j) further left past rOn
  [
    '5 Rcpo(j) past rOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(j;r),IsCpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    '5b IsCpo past rOn (with Rcpo after iOn)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    '5c IsCpo past rOn keeping Rcpo(j) with it',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),Rcpo(j;r),r \\On,i \\On,Rcpo(i;r),',
  ],
  // Try reverse of 443-446 style with In Ps moved right first
  [
    '6 move InPs right toward iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    '6b',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    '6c like 458 reverse one step',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // From after step 2: try moving Rcpo(j) left past i On
  [
    '7 Rcpo(j) left of iOn leaving Rcpo(i)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),IsCpo(j;r),',
  ],
  [
    '7b fold after 7',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
  // Still Rcpo(j) between rOn and iOn. Move Rcpo(j) further left
  [
    '8 Rcpo(j) past rOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),Rcpo(j;r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),',
  ],
  [
    '9 Rcpo(j) past Cpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),Rcpo(j;r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),',
  ],
  [
    '10 fold clean',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),IsCpo(j;r),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
