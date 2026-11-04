import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const path = [
  // from after Pe+Ps added, Ins still present
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  // expand Ins
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Pe past nPu next to Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // park Oa j1 onto t0
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // swap t0 Oa j1 past t Oa j2 (derived)
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // transfer Oa j2 onto t0
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // Now we wanted t0 Oa j2 and keep t Oa j1 for Ins fold of j1...
  // Reverse park: transfer t0 Oa j1 back to t
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // For swap of assignments we need t Oa j2, t Oa j1. So transfer t0 Oa j2 back after reordering
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,', // back to start - not helpful
].map(ensure);

console.log('park path');
checkPath(12, path);

// Better goal: end with t nPu, t Oa j2, t Oa j1
// After having t0 Oa j2, t Oa j1:
// We need t Oa j2 - transfer back from t0 to t via Pe when adjacent
console.log('\ngoal path');
const goal = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // transfer Oa j2 to t0 — now both on t0; then we need them on t in order j2,j1
  // Instead: DON'T transfer Oa j2 to t0. We already have Pe, t Oa j2 after swap!
  // From step with Pe, t Oa j2, t0 Oa j1 — we want t Oa j2 to STAY on t.
  // Then move t0 Oa j1... we need t Oa j1 at end too. Transfer t0 Oa j1 back after moving past?
  // Current: t nPu, t Pe, t Oa j2, t0 Oa j1
  // Transfer t0 Oa j1 back requires Pe adjacent to t0 Oa j1 — Pe is before Oa j2.
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Oa j_2,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\Os,', // Pe past Oa j2? FAIL expected
].map(ensure);
const f = checkPath(12, goal);
console.log(f < 0 ? 'OK' : 'broke ' + f);

// Key insight from axioms line 204-205: with Pe between two nPu nodes, Oa can swap:
// i1 nPu, i2 nPu, i1 Pe i2, i1 Oa j1, i2 Oa j2 <=> same with Oa swapped
console.log(
  '\naxiom swap Oa',
  just(
    12,
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,',
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,'
  ) ?? 'FAIL'
);

// So: duplex nPu, transfer one nPu to t0, then use Oa swap axiom!
console.log('\nnPu+Oa swap strategy');
const p2 = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // duplex nPu
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // move one nPu next to Pe and transfer
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Now need t Oa j1 and t0 Oa j2 for the swap axiom - transfer Oa j2 to t0
  // Pe adjacent to Oa j1 currently. Park Oa j1? Or move Pe to Oa j2:
  // reorder: t nPu, t Pe, t0 nPu, t Oa j1, t Oa j2
  // Can t0 nPu pass Oa? 
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
].map(ensure);
const f2 = checkPath(12, p2);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(p2[f2]!));
  console.log('R', fingerprint(p2[f2 + 1]!));
}
console.log(
  't0 nPu past Oa',
  just(12, ',t_0 \\nPu,t \\Oa j_1,', ',t \\Oa j_1,t_0 \\nPu,') ?? 'FAIL'
);
console.log(
  't nPu past Oa via?',
  just(12, ',t \\nPu,t \\Oa j_1,', ',t \\Oa j_1,t \\nPu,') ?? 'FAIL'
);
