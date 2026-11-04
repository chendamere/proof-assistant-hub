import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'Pe past Oa',
  just(12, ',t \\Pe t_0,t \\Oa j_1,', ',t \\Oa j_1,t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'Oa past Pe',
  just(12, ',t \\Oa j_1,t \\Pe t_0,', ',t \\Pe t_0,t \\Oa j_1,') ?? 'FAIL'
);
console.log(
  'Oa past Oa',
  just(12, ',t \\Oa j_1,t \\Oa j_2,', ',t \\Oa j_2,t \\Oa j_1,') ?? 'FAIL'
);
console.log(
  'nPu past Oa',
  just(12, ',t \\nPu,t \\Oa j_1,', ',t \\Oa j_1,t \\nPu,') ?? 'FAIL'
);

const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // swap Oa order first
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // bubble Pe next to Oa j2 (past nPu)
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // transfer
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // drop extra Pe (bring Pe together first)
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
].map(ensure);

console.log('\npartial');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
