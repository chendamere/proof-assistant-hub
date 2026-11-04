import { just, fingerprint } from './ch24-lab';

// hop17
const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';
const M17a = ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,'; // flip j Ps
const M17b = ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,k \\Ps j,j_0 \\Os,'; // apply 73
const M17c = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,'; // flip back + keep both?
const M17d = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,'; // = B if drop k Ps j_0

console.log('A->M17a', just(17, A17, M17a));
console.log('M17a->M17b', just(17, M17a, M17b));
console.log('M17b->B', just(17, M17b, B17));
console.log('M17a->keep both Ps', just(17, M17a, ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,'));

const path17 = [
  A17,
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,', // reorder for 73
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Ps j,j_0 \\Os,', // 73 replaces? or adds?
  // 73: i Ps j, j Ps m => i Ps j, i Ps m — REPLACES j Ps m with i Ps m? 
  // L: i Ps j, j Ps m  R: i Ps j, i Ps m — yes replaces middle
];
// With i=k, j=j_0, m=j: k Ps j_0, j_0 Ps j => k Ps j_0, k Ps j
const P = [
  A17,
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,', // symmetric
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,', // reorder
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // 73: replaces j_0 Ps j with k Ps j, keeps k Ps j_0
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // need j Ps back - from where?
];

// Alternative: keep j Ps j_0 throughout
// A has j Ps j_0, k Ps j_0. Want add k Ps j then drop k Ps j_0?
// Via: flip to get j_0 Ps j alongside j Ps j_0 (both)?
const Q = [
  A17,
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,', // add flip copy?
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // 73
  B17, // drop k Ps j_0 via ?
];
console.log('\npath Q:');
for (let i = 0; i < Q.length - 1; i++) {
  console.log(i, just(17, Q[i]!, Q[i + 1]!) ?? 'FAIL', fingerprint(Q[i + 1]!));
}

console.log('\npath P:');
for (let i = 0; i < P.length - 1; i++) {
  console.log(i, just(17, P[i]!, P[i + 1]!) ?? 'FAIL', fingerprint(P[i + 1]!));
}

// hop13 - release-next matched move On to Os: check that rule
console.log('\nrelease-next A13->M13c was null earlier but said release-next for move?');
const A13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
const B13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,';
const M13c = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\On,j_0 \\Os,';
console.log('A13->M13c', just(17, A13, M13c));
console.log('M13c->B13', just(17, M13c, B13));

// Check release-next definition
import { axioms } from '../../src/data/axioms';
console.log(axioms.filter(a => /release-next|next.*release/i.test(a.id) || (a.leftSide.includes('\\On') && a.rightSide.includes('\\Os'))).slice(0,5).map(a => [a.id, a.leftSide, a.rightSide]));
