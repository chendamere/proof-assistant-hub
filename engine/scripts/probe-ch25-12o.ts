import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log(
  'insert26 add nPu before Ins with Oa left',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',t \\Oa j_1,t \\nPu,Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'insert26',
  just(12, ',Ins(t;j_2),', ',t \\nPu,Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'insert26 sim',
  just(12, ',Ins(t;j_2),', ',\\sim,t \\nPu,') ?? 'FAIL'
);
console.log(
  'expand Ins after Oa',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',t \\Oa j_1,t \\nPu,t \\Oa j_2,') ?? 'FAIL'
);

// From t Pe, t Oa j1, Ins(t;j2): expand Ins, then park Oa j1 onto t0 again to reorder?
const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,t \\nPu,t \\Oa j_2,t_0 \\Os,',
  // move nPu left past Oa j1? FAIL expected — try Pe transfer park Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,t \\nPu,t \\Oa j_2,t_0 \\Os,',
  // t0 Oa past nPu
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // fold nPu Oa j2 with Pe left
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,', // back
].map(ensure);
console.log('\nre-expand');
checkPath(12, path);

// GOAL: Ins(t;j2), t Oa j1
// Have: t Oa j1, Ins(t;j2)
// Use t0 as shuttle: park Oa j1 on t0, Ins alone, then unpark Oa j1 on the right of Ins
const shuttle = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // transfer Oa j1 to t0 (Pe adjacent!)
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // t0 Oa past Ins to the right
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  // Need Pe on the right of Ins next to t0 Oa — Pe past Ins FAIL
  // Fold? Keep Pe left, move Ins past Pe to the left?
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_2),t \\Pe t_0,t_0 \\Oa j_1,t_0 \\Os,',
].map(ensure);
console.log('\nshuttle');
const f = checkPath(12, shuttle);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(shuttle[f]!));
  console.log('R', fingerprint(shuttle[f + 1]!));
}
console.log(
  'Ins past Pe',
  just(12, ',t \\Pe t_0,Ins(t;j_2),', ',Ins(t;j_2),t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'Pe past Ins',
  just(12, ',Ins(t;j_2),t \\Pe t_0,', ',t \\Pe t_0,Ins(t;j_2),') ?? 'FAIL'
);
