import { chain, j, makeIndex, ensure, loadInduction } from './probe-ch18-lib';

const index = makeIndex(52);
const { proofs } = loadInduction(52);
console.log('proofs', proofs.length);
for (let pi = 0; pi < proofs.length; pi++) {
  const then = proofs[pi]!.then;
  console.log('proof', pi, 'thenlen', then.length);
  const fails: number[] = [];
  for (let i = 0; i < then.length - 1; i++) {
    const r = j(index, then[i]!, then[i + 1]!);
    if (!r) {
      fails.push(i);
      console.log('FAIL', i);
      console.log(' L', ensure(then[i]!));
      console.log(' R', ensure(then[i + 1]!));
    }
  }
  console.log('fails', fails);

  // focus on the In pull hop if present
  for (const i of fails) {
    const L = ensure(then[i]!);
    const R = ensure(then[i + 1]!);
    // mid: In still in both arms as Ps/Pn, then pull
    // try: first change false In Pn position, or pull with In still as Pn/Ps pair
    const mids = [
      // In outside + Bb with In Pn still in false? unlikely
      L.replace(
        ',\\Bb{j_1 \\Pu}{,\\In \\Ps i_1,',
        ',\\In \\Ps i_1,\\Bb{j_1 \\Pu}{,'
      ),
    ];
    // manual mid matching thm8 reverse: In in both arms with Ps/Pn, then pull
    const M =
      ',i_1 \\nPu,\\In \\Ps i_1,\\Bb{j_1 \\Pu}{,i_1 \\Ps i_2,j_1 \\Ps j_2,}{,\\In \\Pn i_1,i_1 \\On,i_2 \\On,j_1 \\On,j_2 \\On,i_1 \\Ps i_2,j_1 \\Ps j_2,Rc(i_1;j_1),Rc(i_2;j_2),i_1 \\Ps i_2,j_1 \\Ps j_2,},';
    console.log('\ntry mid chain', i);
    chain(index, `s${i}`, [L, M, R]);
    const M2 =
      ',i_1 \\nPu,\\Bb{j_1 \\Pu}{,\\In \\Ps i_1,i_1 \\Ps i_2,j_1 \\Ps j_2,}{,\\In \\Pn i_1,i_1 \\On,i_2 \\On,j_1 \\On,j_2 \\On,i_1 \\Ps i_2,j_1 \\Ps j_2,Rc(i_1;j_1),Rc(i_2;j_2),i_1 \\Ps i_2,j_1 \\Ps j_2,},';
    // M2 = reorder false arm In Pn to front
    chain(index, `s${i}b`, [L, M2, M, R]);
  }
}
