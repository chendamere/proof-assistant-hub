import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'transfer Oa Pe after',
  just(12, ',t \\Oa j_2,t \\Pe t_0,', ',t_0 \\Oa j_2,t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'transfer Oa Pe before',
  just(12, ',t \\Pe t_0,t \\Oa j_2,', ',t \\Pe t_0,t_0 \\Oa j_2,') ?? 'FAIL'
);
console.log(
  'transfer rev Pe after',
  just(12, ',t_0 \\Oa j_2,t \\Pe t_0,', ',t \\Oa j_2,t \\Pe t_0,') ?? 'FAIL'
);

const path = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Pe t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // transfer with Pe after Oa
  ',t \\Oa j_1,t \\nPu,t_0 \\Oa j_2,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // move Pe left past nPu to Oa j1
  ',t \\Oa j_1,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // transfer Oa j1 (Pe after Oa)
  ',t_0 \\Oa j_1,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // reorder t0 Oas so j2 is next to Pe for reverse transfer first
  // currently: t0 Oa j1, Pe, nPu, t0 Oa j2
  // move t0 Oa j1 right past Pe, nPu to meet t0 Oa j2? t0Oa past Pe FAIL
  // move t0 Oa j2 left to Pe
  ',t_0 \\Oa j_1,t \\Pe t_0,t_0 \\Oa j_2,t \\nPu,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t_0 \\Oa j_1,t \\Pe t_0,t \\Oa j_2,t \\nPu,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,', // reverse transfer j2
].map(ensure);

console.log('\npath');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
