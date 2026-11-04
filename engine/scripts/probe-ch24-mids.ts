import { just, stepsFor, fingerprint, ensure } from './ch24-lab';
import {
  matchesDerivedBbTransition,
  matchesIndependentItemReorder,
} from '../src/inferenceRules/caseFocus';

// thm6 hop5: move j Oc n past Ps and Del
const A = ',j \\Oc j_0,j \\Oc n,j \\Ps j_0,Del(j_0),j_0 \\Os,';
const B = ',j \\Oc j_0,j \\Ps j_0,Del(j_0),j \\Oc n,j_0 \\Os,';
const mids = [
  ',j \\Oc j_0,j \\Ps j_0,j \\Oc n,Del(j_0),j_0 \\Os,',
  ',j \\Oc j_0,j \\Oc n,Del(j_0),j \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j \\Ps j_0,j_0 \\Os,j \\Oc n,Del(j_0),',
];

console.log('A->B just', just(6, A, B), 'indep', matchesIndependentItemReorder?.(ensure(A), ensure(B)));
for (const M of mids) {
  console.log('--- mid', fingerprint(M));
  console.log(' A->M', just(6, A, M));
  console.log(' M->B', just(6, M, B));
}

// thm7 hop1: add m On
const A7 = ',m \\Op,j \\Ps m,Del(j),';
const B7 = ',m \\Op,j \\Ps m,m \\On,Del(j),';
console.log('\nthm7 A->B', just(7, A7, B7));
const mids7 = [
  ',m \\Op,m \\On,j \\Ps m,Del(j),',
  ',j \\Ps m,m \\Op,m \\On,Del(j),',
  ',m \\Op,j \\Ps m,m \\Op,m \\On,Del(j),',
];
for (const M of mids7) {
  console.log(' mid', fingerprint(M), 'A->M', just(7, A7, M), 'M->B', just(7, M, B7));
}
