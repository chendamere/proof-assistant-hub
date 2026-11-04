/**
 * 11->12 path via create-copy / cpo1 / insert-49; Pe via Od conversion.
 */
import { just, stepsFor, fingerprint } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== create-copy ===');
hop('create-copy', ',r_1 \\Pu,', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,');
hop('create-copy exact axiom shape', ',i \\Pu,', ',i \\Oc i_0, i_0 \\On, i_0 \\Os,'); // guess

// Read via just of known shapes
hop('cc1', ',i \\Pu,', ',i \\Pu, i \\Oc n, n \\On, n \\Os,');
hop('cc2', ',i \\Pu,', ',i \\Oc n, n \\On, n \\Pu, n \\Os,');
hop('cc3', ',', ',i \\Oc n, n \\On, n \\Os,'); // free create?

console.log('\n=== path 11->12 one Cpo ===');
// Start: r1 Pu, Cpo(r1)
// Goal: Cpo(r1), r1 Oc n1, n1 On, n1 Pu, n1 Os
hop('A cpo1', ',r_1 \\Pu, Cpo(r_1),', ',r_1 \\Pu, r_1 \\Od m, Ins(m;r_1), m \\Os,');
hop('B insert-49', ',r_1 \\Pu, Ins(n_1;r_1),', ',Ins(n_1;r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');
// Wait insert-49: j Pu, Ins(t;j) -> Ins, j Oc j0, j0 On, j0 Pu, j0 Os
// So j=r1, t=n1, j0=n1? That would be r1 Oc n1 with n1 being both insert target and copy - weird.
// Actually: Ins(t;j) inserts t as child of j. The copy j Oc j0 creates a copy of j.
hop('insert-49 exact', ',r_1 \\Pu, Ins(t;r_1),', ',Ins(t;r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');

// Alternative: create-copy axiom
import { axioms } from '../../src/data/axioms';
const cc = axioms.find((a) => a.id === 'create-copy');
console.log('create-copy axiom', cc?.leftSide, '=>', cc?.rightSide);
hop('axiom create-copy', cc!.leftSide, cc!.rightSide);

console.log('\n=== Pe: Oc to Od? ===');
hop('Oc On Os -> Od?', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',r_1 \\Od n_1,');
hop('two Od from two Oc then Pe', 
  ',r_1 \\Od n_1, r_2 \\Od n_2, n_1 \\nPs n_2,',
  ',r_1 \\Od n_1, r_2 \\Od n_2, n_1 \\nPs n_2, n_1 \\nPe n_2,'
);
// For positive Pe with nPs - doesn't make sense unless Pe means something else
// Look at actual step: adds Pe not nPe. Check value-comparison-51
hop('vc51?', ',n_1 \\Pu, n_2 \\Pu,', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Pe n_2,');

import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (/value-comparison-51|id-value-equal|pe-sym|number-equal.*Pe/.test(r.id)) {
    console.log(r.id, '\n L', r.leftSide, '\n R', r.rightSide);
  }
}

// Maybe Rc definition introduces Pe?
for (const r of theorems) {
  if (/Rc\(i;j\)/.test(r.leftSide ?? '') && /\\Pe/.test(r.rightSide ?? '') && (r.leftSide + r.rightSide).length < 100) {
    console.log(r.id, '\n L', r.leftSide, '\n R', r.rightSide);
  }
}
for (const r of theorems) {
  if (/\\Pe/.test(r.rightSide ?? '') && /\\Pu/.test(r.leftSide ?? '') && /\\Pu/.test(r.leftSide ?? '') && !(r.leftSide ?? '').includes('\\Pe') && (r.leftSide + r.rightSide).length < 80) {
    console.log('pu-pe', r.id, '\n L', r.leftSide, '\n R', r.rightSide);
  }
}
