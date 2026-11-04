import { just, fingerprint as fp, stepsFor, hypFor } from './ch27-lab';

const hyp = hypFor(65);
const steps = stepsFor(65, 'then');
console.log('0->1 BFS-style gradual');
// From earlier BFS: solved with 4 mids via rcpo-13, rcpo-4, nsimn, assign-42
const L = steps[0]!;
const R = steps[1]!;
console.log('L', fp(L));
console.log('R', fp(R));

const mids = [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', // same as L?
];
// try one-atom: swap i nPu with In
let cur = L;
const path = [cur];
const atoms = (s: string) => {
  // reuse via just probing neighbors from earlier solve json
  return s;
};
import fs from 'fs';
const prev = JSON.parse(fs.readFileSync('out/ch27-65-then-mids.json', 'utf8'));
console.log(JSON.stringify(prev[0], null, 2));

// Fam past Cpo: try with more context removed
console.log('\nFam variants');
const tests: [string, string][] = [
  [',&Fam(r), Cpo(r),', ',Cpo(r), &Fam(r),'],
  [',&Fam(r), r \\On,', ',r \\On, &Fam(r),'],
  [',&Fam(r), i \\On,', ',i \\On, &Fam(r),'],
  [',&Fam(r), Rcpo(i;r),', ',Rcpo(i;r), &Fam(r),'],
  [',IsCpo(i;r), &Fam(r), Cpo(r),', ',IsCpo(i;r), Cpo(r), &Fam(r),'],
  [',i \\nPu, &Fam(r), Cpo(r),', ',i \\nPu, Cpo(r), &Fam(r),'],
  [',Cpo(r), &Fam(r), Rcpo(i;r),', ',Cpo(r), Rcpo(i;r), &Fam(r),'],
  [',&Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),', ',i \\nPu, Cpo(r), r \\On, i \\On, &Fam(r), Rcpo(i;r),'],
  [',&Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),', ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), &Fam(r),'],
];
for (const [a, b] of tests) {
  console.log(just(65, a, b, hyp), '::', a.slice(0, 40), '=>', b.slice(0, 40));
}

// Can we contract Rcpo, move Fam, re-expand?
console.log('\ncontract path idea');
const A = steps[2]!; // after expand
const B = steps[3]!; // Fam moved
console.log('A', fp(A));
console.log('B', fp(B));
// contract: remove Cpo,r On,i On back into just having Rcpo with Fam after IsCpo
const contracted = ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),';
const contracted2 = ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),';
console.log('A->contract', just(65, A, contracted, hyp));
console.log('contract->contract2', just(65, contracted, contracted2, hyp));
console.log('contract2->B expand?', just(65, contracted2, B, hyp));
