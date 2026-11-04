import { just, hypFor, fingerprint as fp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const tests: Array<[string, string, string]> = [
  [
    '27',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    '27mid',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'swap Rcpo',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'fold',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'fold wrong order',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final1',
    ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final1a',
    ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final1b',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final2',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final2a',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'final2b',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
