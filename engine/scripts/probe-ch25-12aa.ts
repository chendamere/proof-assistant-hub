import { just, ensure, checkPath, fingerprint, indexFor } from './ch25-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';

// Simulate having the Pe-linked Oa swap axiom
const hyp = {
  leftSide: ensure(',i_1 \\nPu,i_2 \\nPu,i_1 \\Pe i_2,i_1 \\Oa j_1,i_2 \\Oa j_2,'),
  rightSide: ensure(',i_1 \\nPu,i_2 \\nPu,i_1 \\Pe i_2,i_2 \\Oa j_2,i_1 \\Oa j_1,'),
};

const L = ensure(',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,');
const R = ensure(',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,');
console.log('with hyp', just(12, L, R, hyp));

// Also derived already?
console.log('without', just(12, L, R));

const path = [
  ',Ins(t;j_1),Ins(t;j_2),',
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,t_0 \\Os,Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // duplex nPu + transfer one to t0 + park Oa j2 on t0
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Pe|Oa j1 currently after nPu transfer. Need Pe|Oa j2 to park j2.
  // Move t0 nPu past Oa j1: 
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  // park Oa j1 temporarily? Or move Pe to Oa j2 by parking j1:
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // both Oas on t0 — wrong. Want t Oa j1, t0 Oa j2.
  // Restart park strategy:
].map(ensure);

console.log('\npartial');
checkPath(12, path);

// Cleaner: after expand, Pe past nPu, park ONLY j2:
const clean = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // unpark j1 back — Pe|t0 Oa j2, need Pe|t0 Oa j1. Same-subj can't swap.
  // Instead from Pe, t Oa j2, t0 Oa j1: DON'T transfer j2. Duplex nPu and transfer nPu:
  // BACKUP to step with Pe, t Oa j2, t0 Oa j1
].map(ensure);
console.log('\nclean park');
checkPath(12, clean);

const target = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // unpark j1 first by moving t Oa j2 right past t0 Oa, then Pe|t0 Oa
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,', // back
  // From Pe, t Oa j2, t0 Oa j1: duplex nPu, transfer nPu to t0, THEN we have
  // t nPu, t0 nPu, Pe, t Oa j2, t0 Oa j1 — but we need t Oa j1, t0 Oa j2 for the axiom.
  // So park j2 (transfer), unpark j1:
].map(ensure);

// CORRECT sequence to t nPu, t0 nPu, Pe, t Oa j1, t0 Oa j2:
const ok = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // duplex nPu
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Pe is before t0 nPu before Oa j1. Move t0 nPu past both Oas? Or park j2:
  // Move Pe past t0 nPu past Oa j1 to Oa j2 — Pe past Oa FAIL.
  // Park j1 on t0 (but t0 already has nPu): Pe|Oa j1 after moving t0 nPu past Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t_0 \\nPu,t \\Oa j_2,t_0 \\Os,',
  // now Pe, t0 Oa j1, t0 nPu, t Oa j2 — move to Pe, t0 nPu, t0 Oa j1, t Oa j2 then swap t0 Oa with t Oa
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // transfer Oa j2 to t0 — both on t0 again
  // From Pe, t0 nPu, t0 Oa j1, t Oa j2: transfer j2:
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // unpark j1 to t: Pe|t0 Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // NOW: t nPu, t0 nPu, Pe, t Oa j1, t0 Oa j2  — PERFECT for swap axiom!
].map(ensure);
console.log('\ntarget shape');
const f = checkPath(12, ok);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(ok[f]!));
  console.log('R', fingerprint(ok[f + 1]!));
}
console.log('final', fingerprint(ok[ok.length - 1]!));
console.log('swap needed', fingerprint(L), '=>', fingerprint(R));
