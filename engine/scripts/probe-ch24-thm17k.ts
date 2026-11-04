import { just, fingerprint } from './ch24-lab';

const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';
const P4 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,';

// From P4 drop k Ps j_0: use that k Ps j + j Ps j_0 makes k Ps j_0 redundant via reverse subst?
// Try: reorder to k Ps j, j Ps j_0 then reverse-73 to get k Ps j, k Ps j_0 — that's adding not dropping

// Use identical 0 fold? too heavy.

// Duplex k Ps j_0 then replace one via chain
const Dup = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
console.log('A->Dup', just(17, A17, Dup)); // is there Ps duplicate rule like 71?

// Search Ps duplicate
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (r.leftSide === ',i \\Ps j,' && r.rightSide.includes('i \\Ps j, i \\Ps j')) {
    console.log('dup', r.id, r.rightSide);
  }
}

// Another approach: substitute using j identical j_0 from Oc+Ps
// axioms copy-identical: ?
import { axioms } from '../../src/data/axioms';
const ci = axioms.find((a) => a.id === 'copy-identical');
console.log('copy-identical', ci?.leftSide, '=>', ci?.rightSide);

// Try create-copy path
console.log('A->B direct still', just(17, A17, B17));

// From P4: flip k Ps j_0 away using reverse 73 with j_0 Ps obtained from sym of j Ps
const R = [
  P4,
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // flip j Ps
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,', // reorder
  // reverse 73: k Ps j, k Ps j_0, ... wait 73 forward i Ps j, j Ps m
  // reverse: have i Ps j, i Ps m want i Ps j, j Ps m
  // i=k, j=j (the node), m=j_0: k Ps j, k Ps j_0 => k Ps j, j Ps j_0
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,', // = almost B17
];
console.log('\nR:');
for (let i = 0; i < R.length - 1; i++) {
  console.log(i, just(17, R[i]!, R[i + 1]!) ?? 'FAIL', fingerprint(R[i + 1]!));
}
console.log('Rlast->B', just(17, R[R.length - 1]!, B17));

// Simpler from P4:
const S = [
  P4,
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,', // rev73 with i=k,j=j,m=j_0 needing j Ps j_0 as output from k Ps j_0
];
console.log('\nS:');
for (let i = 0; i < S.length - 1; i++) {
  console.log(i, just(17, S[i]!, S[i + 1]!) ?? 'FAIL');
}
