import { just, ensure, fingerprint } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { theorems } from '../../src/data/theorems';

function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(38, A, B) ?? 'FAIL';
}

// Fail 14: expand create from Pu
const L =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_2 \\Pu,Cpo(r_2),';
const one =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,n_1 \\Os,r_2 \\Pu,Cpo(r_2),';
const R =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,n_1 \\Os,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,n_2 \\Os,';

console.log('both', j(L, R));
console.log('one', j(L, one));
console.log('two', j(one, R));

// Search create/copy rules involving Oc On Pu Os
for (const r of theorems) {
  if (/\\Oc/.test(r.leftSide + r.rightSide) && /\\Pu/.test(r.leftSide + r.rightSide) && /\\Os/.test(r.leftSide + r.rightSide)) {
    if (r.id.includes('cpo') || r.id.includes('create') || r.id.includes('copy') || r.id.includes('null')) {
      console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
    }
  }
}

// Fail 21 add Pe
console.log(
  'add Pe',
  j(
    ',n_1 \\Pu,n_2 \\Pu,n_1 \\Os,n_2 \\Os,',
    ',n_1 \\Pu,n_2 \\Pu,n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,'
  )
);
console.log(
  'add Pe with nPs',
  j(
    ',n_1 \\nPs r_2,n_1 \\Pu,n_2 \\Pu,',
    ',n_1 \\nPs r_2,n_1 \\Pu,n_2 \\Pu,n_1 \\Pe n_2,'
  )
);
