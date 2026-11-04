import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['Pe past t0 Oa', ',t \\Pe t_0,t_0 \\Oa j_1,', ',t_0 \\Oa j_1,t \\Pe t_0,'],
  ['Pe past t0 Oa rev', ',t_0 \\Oa j_1,t \\Pe t_0,', ',t \\Pe t_0,t_0 \\Oa j_1,'],
  ['nPu past Pe', ',t \\nPu,t \\Pe t_0,', ',t \\Pe t_0,t \\nPu,'],
  ['Pe past nPu', ',t \\Pe t_0,t \\nPu,', ',t \\nPu,t \\Pe t_0,'],
  ['Oa past nPu', ',t \\Oa j_1,t \\nPu,', ',t \\nPu,t \\Oa j_1,'],
  ['t0 Oa past t Oa', ',t_0 \\Oa j_1,t \\Oa j_2,', ',t \\Oa j_2,t_0 \\Oa j_1,'],
  ['transfer Oa j1', ',t \\Pe t_0,t \\Oa j_1,', ',t \\Pe t_0,t_0 \\Oa j_1,'],
  ['transfer Oa j2', ',t \\Pe t_0,t \\Oa j_2,', ',t \\Pe t_0,t_0 \\Oa j_2,'],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// Strategy: expand, move Pe next to Oa j1, transfer Oa j1 to t0, reorder t0 Oa past, transfer Oa j2
const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // now get Pe next to Oa j2 - need past t0 Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\Oa j_1,t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\Oa j_1,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
].map(ensure);
console.log('\npath');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
