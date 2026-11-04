import { just, fingerprint } from './ch24-lab';

// Key: mutation axiom reverse adds On when m Ps j + Del(j)
// We have j Ps m. Can we get m Ps j?
const A = ',m \\Op,j \\Ps m,Del(j),';
const mutAdd = ',m \\Ps j,m \\On,Del(j),'; // mutation reverse target form — wrong vars
// For our vars: want something like j Ps m + ? 

// Try using Op as the "previous" dual of On via create/cancel mid-stream
// Path sketch inspired by Insert Op-duplication then cancel:
const start = ',j \\Pn m,m \\Op,Del(j),';
const p = [
  start,
  ',j \\Pn m,m \\Op,m \\On,m \\Op,Del(j),', // create
  ',j \\Pn m,m \\On,m \\Op,m \\Op,Del(j),', // swap On left
  // Now: if we could apply mutation-like on Op...
];

// Check whether axioms-of-assign mutation applies with j/m swapped roles
console.log('mut reverse on j Ps m?', just(7, ',j \\Ps m,Del(j),', ',j \\Ps m,j \\On,Del(j),'));
console.log('mut reverse m Ps j?', just(7, ',m \\Ps j,Del(j),', ',m \\Ps j,m \\On,Del(j),'));

// Can we get m Ps j from j Pn m, m Op?
console.log('start->mPsj', just(7, start, ',m \\Ps j,m \\Op,Del(j),'));
console.log('A->mPsj', just(7, A, ',m \\Op,m \\Ps j,Del(j),'));

// identical node flip Ps?
console.log('flip', just(7, ',j \\Ps m,Del(j),', ',m \\Ps j,Del(j),'));

// Maybe the intended hop uses create then identical reordering to match a known theorem
// Check all hops of current proof
const steps = [
  ',j \\Pn m,m \\Op,Del(j),',
  ',m \\Op,j \\Ps m,Del(j),',
  ',m \\Op,j \\Ps m,m \\On,Del(j),',
  ',j \\Pn m,m \\Op,m \\On,Del(j),',
  ',j \\Pn m,m \\On,m \\Op,Del(j),',
  ',j \\Pn m,Del(j),',
];
console.log('\ncurrent proof:');
for (let i = 0; i < steps.length - 1; i++) {
  console.log(i, just(7, steps[i]!, steps[i + 1]!) ?? 'FAIL');
}

// Alternative proof using mutation dual:
// start -> ... -> m Ps j, m On, Del? No that's removing On not Op.

// Search: rules that REMOVE Op (dOp negative)
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
const all = [...axioms, ...definitions, ...theorems];
const rem = all.filter((r) => {
  const dOp = (r.rightSide.match(/\\Op/g) || []).length - (r.leftSide.match(/\\Op/g) || []).length;
  return dOp < 0 && /Del|\\\\Op/.test(r.leftSide + r.rightSide);
});
console.log('\nrules removing Op:', rem.length);
for (const r of rem.slice(0, 30)) {
  const dOp = (r.rightSide.match(/\\Op/g) || []).length - (r.leftSide.match(/\\Op/g) || []).length;
  const dOn = (r.rightSide.match(/\\On/g) || []).length - (r.leftSide.match(/\\On/g) || []).length;
  console.log(r.id, 'dOp', dOp, 'dOn', dOn);
  console.log(' ', r.leftSide.slice(0, 90));
  console.log(' ', r.rightSide.slice(0, 90));
}
