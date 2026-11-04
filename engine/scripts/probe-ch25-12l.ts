import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// Can Oa cross Ins?
console.log('Oa past Ins', just(12, ',t \\Oa j_2,Ins(t;j_1),', ',Ins(t;j_1),t \\Oa j_2,') ?? 'FAIL');
console.log('Ins past Oa', just(12, ',Ins(t;j_1),t \\Oa j_2,', ',t \\Oa j_2,Ins(t;j_1),') ?? 'FAIL');
console.log('nPu past Ins', just(12, ',t \\nPu,Ins(t;j_1),', ',Ins(t;j_1),t \\nPu,') ?? 'FAIL');

// After park: t nPu, t Pe, t Oa j2, t0 Oa j1, t0 Os
// Move t Oa j2 to the RIGHT of t0 Oa j1 (derived), then Pe adjacent to t0 Oa j1?
console.log(
  'tOa past t0Oa',
  just(12, ',t \\Oa j_2,t_0 \\Oa j_1,', ',t_0 \\Oa j_1,t \\Oa j_2,') ?? 'FAIL'
);

const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // move t Oa j2 past t0 Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // now Pe | t0 Oa j1 — transfer back onto t
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
].map(ensure);
console.log('\nreorder then unpark');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

// That's the no-op again (j1, j2 order).
// We need j2, j1 order: after unpark we'd want t Oa j2, t Oa j1
// So: from Pe, t Oa j2, t0 Oa j1 — transfer Oa j2 onto t0 FIRST (Pe|Oa j2), 
// then reorder t0 Oas, then transfer both back in order?

const path2 = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // transfer Oa j2 to t0
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // swap t0 Oas to j1, j2 or keep — want to bring back j2 first then j1
  // Bring j2 back: already Pe | t0 Oa j2
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,', // no-op
].map(ensure);
console.log('\ntransfer both');
checkPath(12, path2);

// NEW: after both on t0 as t0 Oa j2, t0 Oa j1 — swap them, transfer j1 first then j2?
const path3 = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // swap to t0 Oa j1, t0 Oa j2
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // transfer j1 onto t
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // need Pe | t0 Oa j2 with t Oa j1 in between — move t Oa j1 left past Pe? Oa past Pe FAIL
  // move t Oa j1 right past t0 Oa j2 first: Pe | t0 Oa j2 | t Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // transfer j2 onto t: Pe | t Oa j2 | t Oa j1  YES!
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
].map(ensure);
console.log('\nboth to t0 then restore j2,j1');
const f3 = checkPath(12, path3);
console.log(f3 < 0 ? 'OK' : 'broke ' + f3);
if (f3 >= 0) {
  console.log('L', fingerprint(path3[f3]!));
  console.log('R', fingerprint(path3[f3 + 1]!));
}
