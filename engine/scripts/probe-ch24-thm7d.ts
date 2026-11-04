import { just, fingerprint } from './ch24-lab';

// Goal: get from A to B by adding On via a justified detour that ends cancellable
const A = ',m \\Op,j \\Ps m,Del(j),';
const B = ',m \\Op,j \\Ps m,m \\On,Del(j),';

// Idea from Insert: add On+Op, reorder, then... we need to DROP Op while keeping On.
// That would be reverse of something that turns On into On+Op? 
// Or: use a rule that Op, Ps, On <=> Op, Ps somehow differently.

// What if we go through Pn form and use a known Del property?
const chain = [
  A,
  ',m \\Op,j \\Ps m,m \\On,m \\Op,Del(j),', // create
  ',m \\Op,m \\On,j \\Ps m,m \\Op,Del(j),', // swap On past Ps? 
  ',m \\On,m \\Op,j \\Ps m,m \\Op,Del(j),',
  ',m \\On,j \\Ps m,m \\Op,Del(j),', // cancel one On+Op? leaves On, Ps, Op, Del — wrong direction
  ',m \\Op,j \\Ps m,m \\On,Del(j),', // want B
];

// Actually: cancel->goal works for On+Op removal. So to DROP the original Op we need On without creating an extra Op.
// Is soft creation of lone On allowed anywhere? Check nested Bb / other axioms.

import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
const all = [...axioms, ...definitions, ...theorems];

// Rules whose RHS has more On count than LHS (introduces On)
function countOn(s: string) {
  return (s.match(/\\On/g) || []).length;
}
function countOp(s: string) {
  return (s.match(/\\Op/g) || []).length;
}
const intro = all.filter((r) => countOn(r.rightSide) > countOn(r.leftSide));
console.log('rules introducing On:', intro.length);
for (const r of intro.slice(0, 50)) {
  console.log(r.id, 'dOn', countOn(r.rightSide) - countOn(r.leftSide), 'dOp', countOp(r.rightSide) - countOp(r.leftSide));
  console.log(' ', r.leftSide.slice(0, 80), '=>', r.rightSide.slice(0, 80));
}
