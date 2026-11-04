import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['Ins past t0Oa', ',Ins(t;j_2),t_0 \\Oa j_1,', ',t_0 \\Oa j_1,Ins(t;j_2),'],
  ['t0Oa past Ins', ',t_0 \\Oa j_1,Ins(t;j_2),', ',Ins(t;j_2),t_0 \\Oa j_1,'],
  ['Pe past t0nPu', ',t \\Pe t_0,t_0 \\nPu,', ',t_0 \\nPu,t \\Pe t_0,'],
  // From t Pe, t Oa j2, t0 Oa j1: fold j2 into Ins with nPu
  ['ctx fold', ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,', ',t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,'],
  ['fold keeping Pe left', ',t \\nPu,t \\Pe t_0,t \\Oa j_2,', ',t \\Pe t_0,Ins(t;j_2),'],
  ['fold Pe between', ',t \\nPu,t \\Pe t_0,t \\Oa j_2,', ',Ins(t;j_2),t \\Pe t_0,'],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// Critical path: get to t Oa j2, t Oa j1 by transferring j1 onto t to the RIGHT of j2
// without Pe crossing Oa j2.
// Use a SECOND copy t1?

// Or: move nPu past Pe to between Oa j2 and t0 Oa j1, fold? 
// t Pe, t Oa j2, t nPu, t0 Oa j1 — nPu not past Oa.

// Use Os bubble: axioms allow Os past Oa. Put t0 Oa j1 next to Os, release-next style?

console.log('\nrelease patterns');
console.log(
  'drop Ps Pe Os together?',
  just(
    12,
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
    ',t \\Oc t_0,t_0 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'drop Ps Pe',
  just(12, ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,', ',t \\Oc t_0,t_0 \\Os,') ?? 'FAIL'
);

// Read create-copy / release-next from axioms
import { axioms } from '../../src/data/axioms';
for (const r of axioms) {
  if (/create-copy|release|copy-identical|create-next/.test(r.id)) {
    console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
  }
}

// Another idea: don't expand both Oas from same Ins.
// Start Ins(t;j1), Ins(t;j2). Expand only j2. Create copy. Transfer...
// Actually theorem starts Ins, In - if In is typo for Ins:
console.log('\nstart');
console.log(just(12, ',Ins(t;j_1),Ins(t;j_2),', ',Ins(t;j_1),t \\nPu,t \\Oa j_2,') ?? 'FAIL');

// After create copy + Pe with Ins(t;j1), t Oa j2:
// Expand Ins(t;j1) ONLY when Pe is ready — we need Pe|Oa j2 first.
// Can we move Oa j2 left past Ins using expand+park differently?

// Expand Ins first at the very beginning before create-copy:
const early = [
  ',Ins(t;j_1),Ins(t;j_2),',
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',t \\nPu,t \\Oa j_1,t \\nPu,t \\Oa j_2,', // expand both
  ',t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,', // merge nPu order
].map(ensure);
console.log('\nearly expand');
checkPath(12, early);
console.log(
  'nPu reorder',
  just(12, ',t \\nPu,t \\Oa j_1,t \\nPu,t \\Oa j_2,', ',t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,') ?? 'FAIL'
);
