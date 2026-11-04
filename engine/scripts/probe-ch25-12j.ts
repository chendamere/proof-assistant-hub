import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['t0Oa past Pe', ',t_0 \\Oa j_1,t \\Pe t_0,', ',t \\Pe t_0,t_0 \\Oa j_1,'],
  ['Pe past t0Oa', ',t \\Pe t_0,t_0 \\Oa j_1,', ',t_0 \\Oa j_1,t \\Pe t_0,'],
  ['t0Oa past nPu', ',t_0 \\Oa j_1,t \\nPu,', ',t \\nPu,t_0 \\Oa j_1,'],
  ['t0Oa past tOa', ',t_0 \\Oa j_1,t \\Oa j_2,', ',t \\Oa j_2,t_0 \\Oa j_1,'],
  ['tOa past t0Oa', ',t \\Oa j_2,t_0 \\Oa j_1,', ',t_0 \\Oa j_1,t \\Oa j_2,'],
  ['t0Oa past t0Os', ',t_0 \\Oa j_1,t_0 \\Os,', ',t_0 \\Os,t_0 \\Oa j_1,'],
  ['Os past Oa', ',t_0 \\Os,t \\Oa j_2,', ',t \\Oa j_2,t_0 \\Os,'],
  // release / fold Os?
  ['drop Os with Oc', ',t \\Oc t_0,t_0 \\Os,', ',t \\Oc t_0,'],
  ['release copy', ',t \\Oc t_0,t \\Ps t_0,t_0 \\Os,', ','],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// Idea: after park+swap have t Oa j2, t0 Oa j1. Fold t0 away via releasing copy after transferring Oa j1 back through a different route.
// Use create-next-prev / release patterns from earlier chapters.

// Try: duplex Pe before any Oa, transfer using only one Pe that stays at the Oa frontier
// Or: expand Ins AFTER transferring Oa j2 — but need Pe|Oa j2 without Ins blocking.
// Remove Ins by expanding, park Oa j1 onto t0 Os side by moving Oa j1 to the right past Oa j2 via parking:

console.log('\n--- get t Oa j2 + t Oa j1 ---');
const path = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // Now t has Oa j2. Need also Oa j1 on t. t0 has Oa j1.
  // Move t0 Oa j1 to extreme right next to Os, drop? Or use Pe from the right?
  // Bring t0 Os left next to t0 Oa j1 and somehow release?
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Oa j_1,t_0 \\Os,', // duplex t0 Oa?
].map(ensure);
checkPath(12, path);

// Can we add Pe on the right via 75 from existing Pe? 75 added Pe next to existing earlier when both before Ins
console.log(
  '75 add Pe at end',
  just(
    12,
    ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t \\Pe t_0,t_0 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  '75 add Pe next to t0 Oa',
  just(
    12,
    ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,',
    ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Pe t_0,t_0 \\Oa j_1,'
  ) ?? 'FAIL'
);

// subst: with Pe, copy Oa j1 from t0 back - need adjacency
// What if we temporarily fold t Oa j2 into Ins(t;j2)? Then Pe can move?
console.log(
  'fold Oa j2 with nPu to Ins',
  just(12, ',t \\nPu,t \\Oa j_2,', ',Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'Pe past Ins',
  just(12, ',t \\Pe t_0,Ins(t;j_2),', ',Ins(t;j_2),t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'Pe past Ins rev',
  just(12, ',Ins(t;j_2),t \\Pe t_0,', ',t \\Pe t_0,Ins(t;j_2),') ?? 'FAIL'
);
