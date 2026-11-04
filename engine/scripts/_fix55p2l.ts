import { just, hypFor, checkPath } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const tests: Array<[string, string, string]> = [
  // from partial end
  [
    '0 Rcpo left of InPs',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    '1 InPs right past iOn',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),i \\On,\\In \\Ps i,Rcpo(i;r),',
  ],
  // Rcpo(j) still between rOn and iOn. Try bring IsCpo next to Rcpo then jump both left of Cpo
  [
    '2a IsCpo right to Rcpo',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  [
    '2b IsCpo right past Cpo to rOn',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ],
  // reverse of spoirpor: from IsCpo left of Cpo, move right?
  [
    '3 spoirpor reverse block',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  // After 0: get IsCpo next to Rcpo(j) across Cpo,rOn — use InPs as helper on the right
  [
    '4 move InPs left next to IsCpo then?',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),\\In \\Ps i,r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    '5 InPs next to IsCpo',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),\\In \\Ps i,r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Cpo(r),r \\On,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  // Try: Rcpo(j) swap with InPs then jump with connectivity
  [
    '6 from after1: Rcpo(j) past iOn right (wrong direction)',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,Rcpo(j;r),i \\On,\\In \\Ps i,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),\\In \\Ps i,Rcpo(i;r),',
  ],
  [
    '7 then fold? Rcpo(j) between iOn and Rcpo(i) — no. Move Rcpo(j) past Rcpo(i)',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),\\In \\Ps i,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),\\In \\Ps i,',
  ],
  [
    '8 Rcpo(i) left of Rcpo(j) to iOn',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),\\In \\Ps i,',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),\\In \\Ps i,',
  ],
  [
    '9 fold with Rcpo(j) after — WRONG final order but fold ok',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),\\In \\Ps i,',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),\\In \\Ps i,',
  ],
  // KEY: after fold with (i),(j), use rev/fwd? We need (j),(i). 
  // Unswap approach: go to InPn, we need i On — so fold AFTER unswap is better
  // NEW PLAN: reverse to InPn, rev hyp to (i),(j), go to 439, fold, 
  // then re-add On via create-copy, InPn, fwd hyp, remove On, done.
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');

// Probe create-copy add i On from folded state
const cc: Array<[string, string, string]> = [
  [
    'cc1 add On from folded',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'cc2',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,i \\On,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'cc3 Ops style',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\Op,i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'nsiin with On',
    ',i \\nPu,i \\On,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
];
console.log('--- create-copy ---');
for (const [lab, a, b] of cc) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
