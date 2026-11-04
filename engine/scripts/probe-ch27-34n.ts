import { just, hypFor, fingerprint } from './ch27-lab';

const hyp = hypFor(34);
const tests: [string, string, string][] = [
  ['rev nPu after', ',j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),', ',IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),'],
  ['fwd nPu after', ',IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  [
    'with jOn before',
    ',j \\On,j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',j \\On,IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),',
  ],
  [
    'jnPs past IsCpo no nPu',
    ',j \\On,j \\nPs r,IsCpo(i;r),Rcpo(i;r),',
    ',j \\On,IsCpo(i;r),j \\nPs r,Rcpo(i;r),',
  ],
  // move IsCpo left past j On first, then j nPs past?
  [
    'IsCpo past jOn',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),',
  ],
  [
    'IsCpo past jnPs with nPu after and jOn',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),',
  ],
  // park nPu past Rcpo? can't. Drop Rcpo temporarily?
  [
    'fold? nPu Rcpo',
    ',i \\nPu,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ],
];
for (const [l, a, b] of tests) console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), l);

// Different strategy: from then5, use hyp path that avoids needing 6->7.
// Check if we can go then5 -> then8 or then9 somehow skipping the dup dance.
console.log('\nskip? then5 to then8-ish');
const t5 = ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),';
const t8 = ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),';
console.log('direct', just(34, t5, t8, hyp) ?? 'FAIL');
