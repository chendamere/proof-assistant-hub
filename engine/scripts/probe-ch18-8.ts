import { chain, j, loadInduction, makeIndex, ensure, fp } from './probe-ch18-lib';

const index = makeIndex(8);
const { proofs } = loadInduction(8);
const then = proofs[0]!.then;

console.log('then length', then.length);
for (const step of [5, 6, 7, 9, 10, 11]) {
  const a = then[step]!;
  const b = then[step + 1]!;
  console.log(`\n-- then ${step}->${step + 1} --`, j(index, a, b) ?? 'FAIL');
  console.log(' L', ensure(a));
  console.log(' R', ensure(b));
}

// try mid for 5->6: drop j Pu from true arm via nested null / common factor
{
  const L = then[5]!;
  const R = then[6]!;
  // L has true arm: j Pu, Bb{i Pu}{,}{, j Pu,}
  // maybe: first focus/collapse? Or swap then drop?
  const mids = [
    // push nothing — try dropping via null-54 style on outer? 
  ];
  console.log('\nfp L', fp(L));
  console.log('fp R', fp(R));
}

// 6->7: In Ps i into arms
{
  const L = ensure(then[6]!);
  const R = ensure(then[7]!);
  // L: ,In Ps i, i nPu, Bb{j Pu}{, Bb{i Pu}{,}{, j Pu,}, }{, i On, j On, Rc(i;j), },
  // R: ,i nPu, Bb{j Pu}{, In Ps i, Bb{i Pu}{,}{, j Pu,}, }{, In Ps i, i On, j On, Rc(i;j), },
  const M1 = ',i \\nPu,\\In \\Ps i,\\Bb{j \\Pu}{,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,Rc(i;j),},';
  const M2 = ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},';
  chain(index, 's6via', [L, M1, M2]);
  // also try direct push
  chain(index, 's6direct-mid', [
    L,
    ',\\In \\Ps i,i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},',
    R,
  ]);
}
