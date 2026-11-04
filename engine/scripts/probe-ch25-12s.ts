import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const path = [
  // Arrive at t Oa j1, Ins(t;j2) after dropping old copy — assume we have this
  ',t \\Oa j_1,Ins(t;j_2),',
  // create copy at end
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // Need Oa j1 on the right of Ins next to Pe. Shuttle via expand:
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // Move Oc Ps Pe left next to Oa j1? Or move Oa j1 right...
  // Park Oa j1 onto t0: need Pe|Oa j1. Move Pe left past Oc Ps toward Oa.
  // Pe is already next to Ps Oc. Bubble Pe left past Ins-expanded atoms.
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Pe t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // Pe past Oa j2? FAIL expected. Park Oa j2 first onto t0? Pe|Oa j2 yes!
  ',t \\Oa j_1,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // now Pe past... need Pe next to Oa j1: Pe past t0 Oa? FAIL. t0 Oa past Pe?
].map(ensure);

console.log('setup');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

// Pe past Oc?
console.log('Pe past Oc', just(12, ',t \\Oc t_0,t \\Pe t_0,', ',t \\Pe t_0,t \\Oc t_0,') ?? 'FAIL');
console.log('Pe past Ps', just(12, ',t \\Ps t_0,t \\Pe t_0,', ',t \\Pe t_0,t \\Ps t_0,') ?? 'FAIL');
console.log('Oc past Pe', just(12, ',t \\Pe t_0,t \\Oc t_0,', ',t \\Oc t_0,t \\Pe t_0,') ?? 'FAIL');

// Different approach: before expanding, move Oa j1 past Ins using t0 shuttle with Pe on the RIGHT
// t Oa j1, Ins, Oc, Ps, Pe, Os
// Expand: t Oa j1, t nPu, t Oa j2, Oc, Ps, Pe, Os  
// Transfer Oa j2 to t0 with Pe — already adjacent after bubbling Pe left to Oa j2
// Then transfer Oa j1... 

// Simplest goal from t Oa j1, Ins(t;j2):
// expand both, then use copy on the right to swap Oa order, fold.
console.log('\n--- full from Oa,Ins ---');
const full = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // expand Ins
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // bubble Pe left to Oa j2 (past Ps, Oc)
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Oc t_0,t \\Pe t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Oa j_1,t \\nPu,t \\Oa j_2,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // transfer Oa j2 to t0
  ',t \\Oa j_1,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // t0 Oa past Oc Ps? move t0 Oa right to Os; Pe move left to Oa j1
  // Pe past nPu to Oa j1
  ',t \\Oa j_1,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // transfer Oa j1 to t0
  ',t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,t_0 \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // Now both on t0. Transfer back j2 first then j1:
  // Need Pe|t0 Oa j2. Reorder t0 Oas — same subject can't. 
  // Move t0 Oa j2 next to Pe: currently Pe, nPu, t0 Oa j1, t0 Oa j2
  ',t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\Pe t_0,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  // Pe|t Oa j2 done. Need Pe|t0 Oa j1 with t Oa j2 left of result.
  // Move t Oa j2 left past Pe and nPu? 
  ',t \\Oa j_2,t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
].map(ensure);
const f2 = checkPath(12, full);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(full[f2]!));
  console.log('R', fingerprint(full[f2 + 1]!));
}
