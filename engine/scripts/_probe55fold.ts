import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const cands: Array<[string, string]> = [
  // reverse of unfold property
  [',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),', ',i \\nPu,Rcpo(i;r),'],
  [',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),Rcpo(i;r),'],
  [',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),Rcpo(i;r),'],
  [',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),', ',IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  [',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  [',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,'],
  [',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,'],
  // after hyp+rev nsiin form
  [',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,'],
  [',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,'],
  [',\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,'],
];

for (const [a, b] of cands) {
  console.log(just(THM, a, b, hyp) ?? 'FAIL', '|', fp(a), '=>', fp(b));
}

// Also: what does unfold reverse look like in library?
import { theorems } from '../../src/data/theorems';
const r = theorems.find((t) => t.id === 'recursive-function-rcpo-25-inucpoir');
console.log('\nrule25', r?.leftSide, '=>', r?.rightSide);
// search for reverse
for (const t of theorems) {
  if (!t.id.startsWith('recursive-function-rcpo-')) continue;
  if (t.leftSide.includes('Cpo(r), r \\On, i \\On, Rcpo') || t.rightSide.includes('Cpo(r), r \\On, i \\On, Rcpo')) {
    console.log(t.id, '\n L', t.leftSide, '\n R', t.rightSide);
  }
}
