import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// Fix Oc bubble past Oa with Os
const bubble = [
  ',t \\Oc t_1,t_1 \\Os,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oc t_1,t \\Oa j_1,t_1 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_1,t_1 \\Os,Ins(t;j_2),',
].map(ensure);
console.log('bubble Oc');
checkPath(12, bubble);

// Pe-symmetric then transfer tricks
console.log(
  'Pe sym',
  just(12, ',t \\Pe t_0,', ',t_0 \\Pe t,') ?? 'FAIL'
);
console.log(
  'transfer with sym Pe after Oa',
  just(12, ',t \\Oa j_1,t_0 \\Pe t,', ',t_0 \\Oa j_1,t_0 \\Pe t,') ?? 'FAIL'
);
console.log(
  'transfer t0 Pe t with t0 Oa',
  just(12, ',t_0 \\Pe t,t_0 \\Oa j_1,', ',t_0 \\Pe t,t \\Oa j_1,') ?? 'FAIL'
);

// From t Oa, t Pe: sym to t Oa, t0 Pe t; can't transfer.
// From t Oa, t Pe: reorder via moving Oa right past Pe using temporary fold?
console.log(
  'fold Oa with trailing nPu somehow',
  just(12, ',t \\nPu,t \\Oa j_1,t \\Pe t_0,', ',Ins(t;j_1),t \\Pe t_0,') ?? 'FAIL'
);

// CRITICAL: we have t Pe, t Oa j1, Ins(t;j2) as reachable.
// Goal Ins(t;j2), Ins(t;j1) = Ins(t;j2), t nPu, t Oa j1
// So we need Ins before Oa j1.
// insert-0 adds nPu before Ins: t Pe, t Oa j1, t nPu, Ins
// Still Oa before Ins.

// What if we fold Oa j1 with nPu from insert-0 AFTER moving nPu before Oa?
// t Pe, t Oa j1, t nPu, Ins — nPu past Oa FAIL
// t Pe, t nPu, t Oa j1, Ins — fold to t Pe, Ins(t;j1), Ins(t;j2)!!!
console.log('\n--- fold j1 first ---');
console.log(
  'get nPu before Oa',
  just(12, ',t \\Oa j_1,t \\nPu,Ins(t;j_2),', ',t \\nPu,t \\Oa j_1,Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'insert0 then',
  just(12, ',t \\Oa j_1,Ins(t;j_2),', ',t \\Oa j_1,t \\nPu,Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'fold j1 leaving Ins j2',
  just(12, ',t \\nPu,t \\Oa j_1,Ins(t;j_2),', ',Ins(t;j_1),Ins(t;j_2),') ?? 'FAIL'
);

// Use Pe to park Oa j1, insert nPu, unpark Oa after nPu
const park = [
  ',t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t_0 \\Oa j_1,t \\nPu,Ins(t;j_2),', // insert-0
  // unpark Oa after nPu: need Pe|t0 Oa, transfer to t after nPu
  // currently Pe|t0 Oa — transfer gives t Oa before nPu again
  ',t \\Pe t_0,t \\Oa j_1,t \\nPu,Ins(t;j_2),',
  // move t0 Oa past nPu first while parked
  ',t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t \\nPu,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,Ins(t;j_1),Ins(t;j_2),',
].map(ensure);
console.log('\npark nPu unpark');
const f = checkPath(12, park);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(park[f]!));
  console.log('R', fingerprint(park[f + 1]!));
}
