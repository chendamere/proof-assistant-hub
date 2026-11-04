import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['Ps subst Oa', ',t \\Ps t_0,t_0 \\Oa j_1,', ',t \\Ps t_0,t \\Oa j_1,'],
  ['Ps subst Oa rev', ',t \\Ps t_0,t \\Oa j_1,', ',t \\Ps t_0,t_0 \\Oa j_1,'],
  ['Pe subst via id 70', ',t \\Pe t_0,t_0 \\Oa j_1,', ',t \\Pe t_0,t \\Oa j_1,'],
  ['Oc subst Oa', ',t \\Oc t_0,t_0 \\Oa j_1,', ',t \\Oc t_0,t \\Oa j_1,'],
  // From Ins, t0 Oa without Pe — identical subst?
  ['Ins t0Oa with Ps', ',t \\Ps t_0,Ins(t;j_2),t_0 \\Oa j_1,', ',t \\Ps t_0,Ins(t;j_2),t \\Oa j_1,'],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// After t Pe, Ins, t0 Oa: drop Pe via 75 reverse (need Ps), keep Ps for subst!
const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  // drop Pe
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  // Ps subst Oa onto t
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_2),t \\Oa j_1,t_0 \\Os,',
].map(ensure);
console.log('\nPs subst path');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
