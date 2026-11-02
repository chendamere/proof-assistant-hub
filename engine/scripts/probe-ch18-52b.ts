import { j, makeIndex, ensure, loadInduction, chain } from './probe-ch18-lib';

const index = makeIndex(52);
const { proofs } = loadInduction(52);
const then = proofs[0]!.then;
console.log('thenlen', then.length);

// Only check hops that matched baseline-style In-pull / Ps-copy
for (let i = 60; i < then.length - 1; i++) {
  const r = j(index, then[i]!, then[i + 1]!);
  if (!r) {
    console.log('FAIL', i);
    console.log(' L', ensure(then[i]!));
    console.log(' R', ensure(then[i + 1]!));
  } else if (i >= 64 && i <= 70) {
    console.log('ok', i, r);
  }
}

// Specific: copy two Ps into false
const L =
  ',i_1 \\nPu,\\Bb{j_1 \\Pu}{,\\In \\Ps i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,}{,i_1 \\On,i_2 \\On,j_1 \\On,j_2 \\On,\\In \\Pn i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,Rc(i_1;j_1),Rc(i_2;j_2),},';
const R =
  ',i_1 \\nPu,\\Bb{j_1 \\Pu}{,\\In \\Ps i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,}{,i_1 \\On,i_2 \\On,j_1 \\On,j_2 \\On,\\In \\Pn i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,Rc(i_1;j_1),Rc(i_2;j_2),i_1 \\Ps i_2,j_1 \\Ps j_2,},';
const M =
  ',i_1 \\nPu,\\Bb{j_1 \\Pu}{,\\In \\Ps i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,}{,i_1 \\On,i_2 \\On,j_1 \\On,j_2 \\On,\\In \\Pn i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,Rc(i_1;j_1),Rc(i_2;j_2),i_1 \\Ps i_2,},';
console.log('\ndirect', j(index, L, R));
chain(index, 'two-ps', [L, M, R]);
