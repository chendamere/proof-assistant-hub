import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 2);

const tests = [
  ['drop Rcpoj', ',IsCpo(j;r),Rcpo(j;r),', ',IsCpo(j;r),'],
  ['drop with tilde', ',IsCpo(j;r),Rcpo(j;r),', ',\\sim,IsCpo(j;r),'],
  ['swap?', ',IsCpo(j;r),Rcpo(j;r),', ',Rcpo(j;r),IsCpo(j;r),'],
  ['add Rcpoj', ',IsCpo(j;r),', ',IsCpo(j;r),Rcpo(j;r),'],
  ['add tilde Rcpo', ',\\sim,IsCpo(j;r),', ',IsCpo(j;r),Rcpo(j;r),'],
  [
    'drop in context',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'drop tilde in context',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\sim,IsCpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'fold after parking Rcpoj via drop',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(THM, a, b, hyp) ?? 'FAIL');
