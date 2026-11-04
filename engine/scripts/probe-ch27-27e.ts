import { just, fingerprint, hypFor } from './ch27-lab';

const hyp = hypFor(27);
const tests: [string, string, string][] = [
  ['bare IsCpo past nPu', ',i \\nPu,IsCpo(i;r),', ',IsCpo(i;r),i \\nPu,'],
  ['with Rcpo', ',i \\nPu,IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['with Cpo', ',i \\nPu,IsCpo(i;r),Cpo(r),', ',IsCpo(i;r),i \\nPu,Cpo(r),'],
  ['In+IsCpo past nPu', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,'],
  ['In+IsCpo+Rcpo', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['In reorder only', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),'],
  ['official hop', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['unfold bare', ',i \\nPu,IsCpo(i;r),Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  ['unfold then0', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  ['unfold mid In', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  ['unfold IsCpo adj Rcpo', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  ['unfold nPu adj Rcpo', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  // after unfold, can we get IsCpo before nPu?
  ['after unfold IsCpo past nPu', ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),', ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),'],
  ['rcpo-10 reverse?', ',i \\nPu,IsCpo(i;r),Cpo(r),', ',IsCpo(i;r),i \\nPu,Cpo(r),'],
  ['rcpo-10 forward', ',IsCpo(i;r),i \\nPu,Cpo(r),', ',IsCpo(i;r),Cpo(r),i \\nPu,'],
];

for (const [label, a, b] of tests) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), label);
}
