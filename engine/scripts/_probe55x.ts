import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 0);
const T = 55;
const tests: Array<[string, string, string]> = [
  ['a', ',IsCpo(i;r),i \\nPu,\\In \\Ps i,', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,'],
  ['b', ',Cpo(r),r \\On,IsCpo(i;r),i \\nPu,\\In \\Ps i,', ',Cpo(r),r \\On,i \\nPu,IsCpo(i;r),\\In \\Ps i,'],
  ['c', ',Cpo(r),r \\On,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,', ',Cpo(r),r \\On,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,'],
  [
    'd',
    ',Cpo(r),r \\On,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  ['e', ',IsCpo(i;r),i \\nPu,', ',i \\nPu,IsCpo(i;r),'],
  ['f', ',IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,'],
  // alt: move InPs past i nPu first from step 11, then swap
  [
    'g InPs past nPu first',
    ',Cpo(r),r \\On,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'h then nPu past IsCpo? InPs between',
    ',Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  // From step10: IsCpo, Cs, Rs, i nPu, InPs, i On, Cu, Ru, Rcpo - before IsCpo past Cs
  // Instead move i nPu left past Rs,Cs to next to IsCpo without InPs after nPu
  [
    'from10 nPu past Rs',
    ',IsCpo(i;r),Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',IsCpo(i;r),Cpo(r),i \\nPu,r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'from10 block Cs past nPu left (= nPu right) wait — block nPu left past Cs',
    ',IsCpo(i;r),Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, '=>', just(T, a, b, h) ?? 'FAIL');
