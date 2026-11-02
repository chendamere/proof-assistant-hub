import { chain, j, loadInduction, makeIndex, ensure } from './probe-ch18-lib';

const index = makeIndex(8);
const { proofs } = loadInduction(8);
const then = proofs[0]!.then;
console.log('thenlen', then.length);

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
console.log('fail hops', fails);

// mid for push Bb{i Pu} into false arm (step 10->11)
if (fails.includes(10)) {
  const L = then[10]!;
  const R = then[11]!;
  // try derived common arm factor reverse / equiv-code-dist push
  console.log('direct', j(index, L, R));
  // mid: first pull nested Bb to trailing on true only? 
  const M1 =
    ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,\\In \\Pn i,Rc(i;j),\\Bb{i \\Pu}{,}{,j \\Pu,},},';
  chain(index, 'push-bb', [L, M1, R]);
}
