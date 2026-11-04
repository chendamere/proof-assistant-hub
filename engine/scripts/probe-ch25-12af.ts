import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const full = [
  // start
  ',Ins(t;j_1),Ins(t;j_2),',
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,t_0 \\Os,Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // duplex nPu, transfer one, park j1, get to fold-t0 bridge start
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\nPu,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\nPu,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\nPu,t_0 \\Os,',
  // Need t0 nPu before t0 Oa j2 for fold — currently nPu after both Oas.
  // Move nPu left: can't past t0 Oa. Use fold path from 12ab differently.
  // From Pe, t Oa j2, t0 Oa j1, t0 nPu: move t0 nPu left past t0 Oa j1 only if we first move t0 Oa j1...
  // Reorder: put t0 nPu next to Pe before Oas by moving Oas right past nPu? Oa past nPu same subj FAIL.
  // Alternative from step with Pe, t0 Oa j1, t0 nPu, t Oa j2 (before moving nPu right):
].map(ensure);

console.log('full attempt');
const f = checkPath(12, full);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(full[f]!));
  console.log('R', fingerprint(full[f + 1]!));
}

// From known good mid: t nPu, t0 nPu, Pe, t0 Oa j1, t Oa j2  (12ab fold start)
// How to reach it - from after park j1 with t0 nPu still between?
const toBridge = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  // swap t0 Oa past t0 nPu? FAIL. 
  // Move t0 nPu right past t Oa, then derived swap, transfer — that was 12ab pre which got both on t0 with nPu after.
  // From here: move t0 Oa right past t0 nPu by parking through t:
  // transfer j1 back, move t0 nPu, repark?
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // NOW we have t nPu, t0 nPu, Pe, t Oa j1, t Oa j2 — park j2 via temporary j1 park
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // HERE: t nPu, t0 nPu, Pe, t Oa j2, t0 Oa j1  — this is 12ab fold start (with j's swapped from 12ab)!
  // 12ab had Pe, t0 Oa j1, t Oa j2 then swap to Pe, t Oa j2, t0 Oa j1. Same!
].map(ensure);
console.log('\ntoBridge');
const f2 = checkPath(12, toBridge);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(toBridge[f2]!));
  console.log('R', fingerprint(toBridge[f2 + 1]!));
}
console.log('bridge start', fingerprint(toBridge[toBridge.length - 1]!));
