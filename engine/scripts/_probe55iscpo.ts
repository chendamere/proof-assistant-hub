import { just, hypFor } from './ch27-lab.ts';
const h0 = hypFor(55, 0);
const h1 = hypFor(55, 1);
const tests: Array<[string, string, string, typeof h0]> = [
  [
    'p0 IsCpo-Cpo',
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),IsCpo(i;r),r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    h0,
  ],
  [
    'p0 IsCpo past both',
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    h0,
  ],
  [
    'p1 IsCpo-Cpo(r1)',
    ',i \\nPu,IsCpo(i;r_1),Cpo(r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    ',i \\nPu,Cpo(r_1),IsCpo(i;r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    h1,
  ],
  [
    'p1 IsCpo past both',
    ',i \\nPu,IsCpo(i;r_1),Cpo(r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    ',i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    h1,
  ],
  [
    'p1 noP IsCpo-Cpo',
    ',i \\nPu,IsCpo(i;r_1),Cpo(r_1),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    ',i \\nPu,Cpo(r_1),IsCpo(i;r_1),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    h1,
  ],
  [
    'p1 noP past both',
    ',i \\nPu,IsCpo(i;r_1),Cpo(r_1),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    ',i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(i;r_1),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    h1,
  ],
  // Try parking nPu differently — IsCpo first then Cpo
  [
    'p1 IsCpo front past Cpo',
    ',IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    ',i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),',
    h1,
  ],
  [
    'p1 rcpo-12 IsCpo-Cpo only',
    ',IsCpo(i;r_1),Cpo(r_1),r_1 \\On,Rcpo(i;r_1),',
    ',Cpo(r_1),r_1 \\On,IsCpo(i;r_1),Rcpo(i;r_1),',
    h1,
  ],
  [
    'p1 with iOn after',
    ',IsCpo(i;r_1),Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),',
    ',Cpo(r_1),r_1 \\On,IsCpo(i;r_1),i \\On,Rcpo(i;r_1),',
    h1,
  ],
];
for (const [n, a, b, h] of tests) {
  console.log(n, just(55, a, b, h) ?? 'FAIL');
}
