import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// From t Pe, t nPu, Ins, t0 Oa j1 — expand Ins, use dual nPu Pe Oa machinery
const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // transfer one nPu to t0 (Pe past one nPu)
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // now have t nPu, t0 nPu, Pe, t Oa j2, t0 Oa j1 — SWAP Oas via derived/axiom?
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Want: somehow t Oa j1 and t0 Oa j2? That would be CROSS assign — need different rule
].map(ensure);
console.log('dual nPu');
checkPath(12, path);

console.log(
  'cross Oa via Pe nPu',
  just(
    12,
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,',
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,'
  ) ?? 'FAIL'
);
console.log(
  'reorder only',
  just(
    12,
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,',
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,'
  ) ?? 'FAIL'
);

// Drop copy scaffolding while keeping t Oa j1, Ins(t;j2) then recreate copy on the RIGHT of Ins
console.log('\ndrop scaffolding');
console.log(
  'drop Pe',
  just(
    12,
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'drop Ps',
  just(
    12,
    ',t \\Oc t_0,t \\Ps t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
    ',t \\Oc t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'drop Oc Os',
  just(12, ',t \\Oc t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,', ',t \\Oa j_1,Ins(t;j_2),') ?? 'FAIL'
);

// Recreate copy AFTER Ins: from t Oa j1, Ins create copy at end, Pe at end
console.log('\nrecreate on right');
const right = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oc t_0,t_0 \\Os,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
].map(ensure);
const f = checkPath(12, right);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(right[f]!));
  console.log('R', fingerprint(right[f + 1]!));
}
