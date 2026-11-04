import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'fold Pe left of nPu Oa',
  just(12, ',t \\Pe t_0,t \\nPu,t \\Oa j_2,', ',t \\Pe t_0,Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'fold nPu Oa Pe between via reorder first',
  just(12, ',t \\nPu,t \\Pe t_0,t \\Oa j_2,', ',t \\Pe t_0,t \\nPu,t \\Oa j_2,') ?? 'FAIL'
);

const path = [
  // reach t Oa j2 + t0 Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // Pe past nPu already done. Move Pe left of nPu for fold
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // fold to Ins
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  // t0 Oa past Ins
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // transfer Oa j1 onto t
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // reorder t Oa j1 past Ins? or expand path
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t \\Oa j_1,t_0 \\Os,',
].map(ensure);

console.log('\nfold-Ins bridge');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

console.log(
  'tOa past Ins',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',Ins(t;j_2),t \\Oa j_1,') ?? 'FAIL'
);
console.log(
  'Ins past tOa',
  just(12, ',Ins(t;j_2),t \\Oa j_1,', ',t \\Oa j_1,Ins(t;j_2),') ?? 'FAIL'
);
