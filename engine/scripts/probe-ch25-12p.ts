import { just, ensure, checkPath, fingerprint } from './ch25-lab';
import { theorems } from '../../src/data/theorems';

for (const id of [
  'theorems-of-insert-node-function-0-nstjtnu',
  'theorems-of-delete-node-function-0-eljjnue',
]) {
  const r = theorems.find((t) => t.id === id);
  console.log(id, r?.leftSide, '=>', r?.rightSide);
}

const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // add nPu via insert-0
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,t \\nPu,Ins(t;j_2),t_0 \\Os,',
  // expand Ins
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,t \\nPu,t \\nPu,t \\Oa j_2,t_0 \\Os,',
  // park Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,t \\nPu,t \\nPu,t \\Oa j_2,t_0 \\Os,',
  // t0 Oa past nPus
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,t \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // fold one nPu with Oa j2 — need them adjacent with optional Pe left
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
].map(ensure);
console.log('\npath');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

// Simpler endgame from t Oa j1, Ins(t;j2) WITHOUT copy:
console.log('\nendgame no copy');
const eg = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,t \\nPu,Ins(t;j_2),',
  ',t \\Oa j_1,t \\nPu,t \\nPu,t \\Oa j_2,',
  // need t nPu, t Oa j2, t Oa j1 or Ins(t;j2), Ins(t;j1)
].map(ensure);
checkPath(12, eg);

// With Pe available, from t Oa j1, Ins — transfer Oa j1 to t0, expand? 
// Already tried shuttle.

// KEY: after t Pe, t Oa j1, Ins(t;j2) — use insert-0 to add nPu BETWEEN Oa and Ins:
console.log(
  'nPu between',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',t \\Oa j_1,t \\nPu,Ins(t;j_2),') ?? 'FAIL'
);
// Then expand: t Oa j1, t nPu, t nPu, t Oa j2
// Duplex nPu - can we fold Oa j1 with a nPu on its right?
console.log(
  'fold Oa j1 with nPu on right',
  just(12, ',t \\Oa j_1,t \\nPu,', ',Ins(t;j_1),') ?? 'FAIL'
);
console.log(
  'fold nPu Oa order',
  just(12, ',t \\nPu,t \\Oa j_1,', ',Ins(t;j_1),') ?? 'FAIL'
);
console.log(
  'reorder Oa nPu',
  just(12, ',t \\Oa j_1,t \\nPu,', ',t \\nPu,t \\Oa j_1,') ?? 'FAIL'
);
