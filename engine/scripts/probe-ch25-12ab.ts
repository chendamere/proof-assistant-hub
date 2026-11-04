import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'Pe past Ins(t0)',
  just(12, ',t \\Pe t_0,Ins(t_0;j_2),', ',Ins(t_0;j_2),t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'Ins(t0) past Pe',
  just(12, ',Ins(t_0;j_2),t \\Pe t_0,', ',t \\Pe t_0,Ins(t_0;j_2),') ?? 'FAIL'
);

// Full path to t Oa j1, t0 Oa j2 via fold bridge on t0
const path = [
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,',
  // derived swap
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,',
  // transfer j2 onto t0
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  // fold j2 with t0 nPu into Ins(t0;j2) — need nPu adjacent before Oa j2
  ',t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,Ins(t_0;j_2),t_0 \\Oa j_1,',
  // Pe past Ins(t0)?
  ',t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t_0 \\Oa j_1,',
  ',t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t \\Oa j_1,',
  // expand Ins(t0) back or transfer — have t Oa j1, Ins(t0;j2)
  // Expand Ins(t0): t nPu, t0 nPu, t0 Oa j2, Pe, t Oa j1
].map(ensure);
console.log('\nfold t0 bridge');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

// Get to starting shape of this path
const pre = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  // Move t0 nPu left past t0 Oa? FAIL. Move t0 Oa right past t0 nPu? FAIL.
  // Move t0 nPu right past t Oa j2 first, then...
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\nPu,t_0 \\Os,',
  // derived: t0 Oa past t Oa
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\nPu,t_0 \\Os,',
  // transfer j2
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\nPu,t_0 \\Os,',
  // move t0 nPu left next to Oa j2 for fold — past t0 Oa j1
  // same subject FAIL. Move both Oas: fold needs nPu before Oa j2.
  // Reorder to t0 nPu, t0 Oa j2, t0 Oa j1: need nPu past Oas from the right.
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
].map(ensure);
console.log('\npre');
const f2 = checkPath(12, pre);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(pre[f2]!));
  console.log('R', fingerprint(pre[f2 + 1]!));
}
console.log(
  't0nPu past t0Oa from right',
  just(12, ',t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\nPu,', ',t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,') ?? 'FAIL'
);
console.log(
  't0nPu past one t0Oa',
  just(12, ',t_0 \\Oa j_1,t_0 \\nPu,', ',t_0 \\nPu,t_0 \\Oa j_1,') ?? 'FAIL'
);
