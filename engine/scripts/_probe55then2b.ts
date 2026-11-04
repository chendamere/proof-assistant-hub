import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 2);
const fp = fingerprint;

const L = ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),';
const cands = [
  // move IsCpo(j) left past i On
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(j;r), IsCpo(j;r), Rcpo(i;r),',
  // add i nPc r
  ',\\In \\Ps i, IsCpo(i;r), i \\nPc r, i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, i \\nPc r, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  // swap Rcpo(j) with Rcpo(i) first? 
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
];
for (const R of cands) console.log(just(THM, L, R, hyp) ?? 'FAIL', '|', fingerprint(R).slice(0, 100));

// Can we add i nPc from IsCpo?
console.log(
  'add nPc',
  just(THM, ',IsCpo(i;r),', ',IsCpo(i;r), i \\nPc r,', hyp) ?? 'FAIL',
  just(THM, ',IsCpo(i;r),', ',i \\nPc r, IsCpo(i;r),', hyp) ?? 'FAIL',
  just(THM, ',IsCpo(i;r),', ',\\sim, i \\nPc r,', hyp) ?? 'FAIL'
);
