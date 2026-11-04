import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'bare reverse create-copy',
  just(12, ',t \\Oc t_0,t_0 \\Os,', ',') ?? 'FAIL'
);
console.log(
  'Oc past Oa',
  just(12, ',t \\Oc t_0,t \\Oa j_1,', ',t \\Oa j_1,t \\Oc t_0,') ?? 'FAIL'
);
console.log(
  'Oc past Ins',
  just(12, ',t \\Oc t_0,Ins(t;j_2),', ',Ins(t;j_2),t \\Oc t_0,') ?? 'FAIL'
);
console.log(
  'Os past Ins',
  just(12, ',Ins(t;j_2),t_0 \\Os,', ',t_0 \\Os,Ins(t;j_2),') ?? 'FAIL'
);

// Drop copy from t Oc, t Oa, Ins, t0 Os
const drop = [
  ',t \\Oc t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oa j_1,t \\Oc t_0,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),',
].map(ensure);
console.log('\ndrop copy');
const f = checkPath(12, drop);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(drop[f]!));
  console.log('R', fingerprint(drop[f + 1]!));
}

// Recreate copy at end: create-copy adds at beginning typically
console.log(
  'create at end via mid',
  just(
    12,
    ',t \\Oa j_1,Ins(t;j_2),',
    ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'create then bubble',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',t \\Oc t_0,t_0 \\Os,t \\Oa j_1,Ins(t;j_2),') ?? 'FAIL'
);

// From t Oa j1, Ins, t Oc, t Ps, t Pe, t0 Os — Pe is AFTER Ins!
const rightPe = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oc t_0,t_0 \\Os,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_0,t_0 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // transfer Oa j1 — need Pe adjacent to Oa j1, so move Oa right past Ins first via shuttle onto... 
  // Oa j1 is LEFT of Ins, Pe is RIGHT. Move Oa via expand?
].map(ensure);
console.log('\nrightPe setup');
const f2 = checkPath(12, rightPe);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(rightPe[f2]!));
  console.log('R', fingerprint(rightPe[f2 + 1]!));
}
