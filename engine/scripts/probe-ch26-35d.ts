import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { ensure, fingerprint, just, hypFor } from './ch26-lab';

const hyp = hypFor(35);

const L = ensure(
  ',\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\Pu,Cpo(r),}{,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
const mid = ensure(
  ',\\In \\Ps i,i \\nPc r,i \\nPu,j \\nPc r,\\Bb{j \\Pu}{,j \\Pu,Cpo(r),}{,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
const R = ensure(
  ',\\In \\Ps i,i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\nPc r,j \\Pu,Cpo(r),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);

console.log('derived L->mid', matchesDerivedBbTransition(L, mid));
console.log('derived mid->R', matchesDerivedBbTransition(mid, R));
console.log('derived L->R', matchesDerivedBbTransition(L, R));

console.log('just L->mid', just(35, L, mid, hyp) ?? 'FAIL');
console.log('just mid->R', just(35, mid, R, hyp) ?? 'FAIL');

// fail 12: pull outer into Bb / factor
const L12 = ensure(
  ',\\In \\Ps i,i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
const R12 = ensure(
  ',\\Bb{j \\Pu}{\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
// Fix R12 - need commas in arms like official
const R12b = ensure(
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
console.log('\nfail12 derived', matchesDerivedBbTransition(L12, R12b));
console.log('fail12 just', just(35, L12, R12b, hyp) ?? 'FAIL');

// mid: first push In Ps, i nPc, i nPu adjacent then into arms one at a time?
const m12a = ensure(
  ',\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},\\In \\Ps i,i \\nPc r,i \\nPu,'
);
const m12b = ensure(
  ',i \\nPu,\\In \\Ps i,i \\nPc r,\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
console.log('L12->m12b derived', matchesDerivedBbTransition(L12, m12b));
console.log('L12->m12b just', just(35, L12, m12b, hyp) ?? 'FAIL');

// Common arm factor reverse = push shared prefix into arms
// Current L12 already has j nPc inside both arms; outer In Ps, i nPc, i nPu need to go in
// Try pushing one atom at a time with adjacency
const push1 = ensure(
  ',i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,j \\nPc r,Cpo(r),Rc(i;j),}{,\\In \\Ps i,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
const adjIn = ensure(
  ',i \\nPc r,i \\nPu,\\In \\Ps i,\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},'
);
console.log('\nreorder In adj', just(35, L12, adjIn, hyp) ?? 'FAIL', 'derived', matchesDerivedBbTransition(L12, adjIn));
console.log('push In', just(35, adjIn, push1, hyp) ?? 'FAIL', 'derived', matchesDerivedBbTransition(adjIn, push1));
