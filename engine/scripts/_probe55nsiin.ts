/** Probe nsiin adjacency requirements for In Ps↔Pn */
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const tests: Array<[string, string, string]> = [
  [
    'bare nsiin',
    ',\\In \\Ps i,i \\On,',
    ',i \\On,\\In \\Pn i,',
  ],
  [
    'nsiin reverse',
    ',i \\On,\\In \\Pn i,',
    ',\\In \\Ps i,i \\On,',
  ],
  [
    'with context before',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'rev with context',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'hyp apply',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'unfold',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ],
  [
    'fold',
    ',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'fold with In Ps between',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  // original hard insert - does any one-step work?
  [
    'orig insert IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ],
  // Can we apply hyp with single IsCpo after rearrange from step4?
  [
    'from4 to nsiin-ready via?',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
];

for (const [lab, a, b] of tests) {
  console.log(lab, '=>', just(THM, a, b, hyp) ?? 'FAIL', '| nohyp', just(THM, a, b, null) ?? 'FAIL');
}
