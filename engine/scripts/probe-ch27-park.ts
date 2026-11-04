import { just, hypFor } from './ch27-lab';
import { theorems } from '../../src/data/theorems';

const hyp = hypFor(65);

for (const t of theorems) {
  if (!t.id.includes('nsiin') && !t.id.includes('next-order')) continue;
  if (t.leftSide.includes('nPu') || t.rightSide.includes('nPu') || t.leftSide.includes('\\Pn')) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}

console.log('--- hops ---');
const hops: [string, string, string][] = [
  ['InPn/nPu', ',\\In \\Pn i, i \\nPu,', ',i \\nPu, \\In \\Pn i,'],
  ['nPu/InPn', ',i \\nPu, \\In \\Pn i,', ',\\In \\Pn i, i \\nPu,'],
  ['IsCpo/nPu', ',IsCpo(i;r), i \\nPu,', ',i \\nPu, IsCpo(i;r),'],
  ['full1', ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  ['full2', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  ['hyp after park', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'],
  // From Fam before nPu: move nPu right past Rcpo using expand+derived?
  ['Fam nPu Rcpo -> Fam Rcpo nPu', ',&Fam(r), i \\nPu, Rcpo(i;r),', ',&Fam(r), Rcpo(i;r), i \\nPu,'],
  ['with IsCpo', ',IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', ',IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'],
];
for (const [n, a, b] of hops) {
  console.log(n, just(65, a, b, hyp));
}
