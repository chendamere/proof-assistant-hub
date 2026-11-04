import { just, fingerprint } from './ch24-lab';

const P4 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';

// Reorder P4 for reverse 73 with i=k, rule-j=j, m=j_0
const T1 = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j \\Ps j_0,j_0 \\Os,';
const T2 = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,'; // after rev73 drops k Ps j_0

console.log('P4->T1', just(17, P4, T1));
console.log('T1->T2', just(17, T1, T2));
console.log('T2->B', just(17, T2, B17));

// Without extra j Ps present during rev73
const U1 = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j_0 \\Os,';
const U2 = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,';
console.log('U1->U2', just(17, U1, U2));
console.log('from P4 to U1', just(17, P4, U1)); // drop j Ps temporarily?

// Duplex approach: A->Dup k Ps, use one with flipped j for 73
const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const Dup = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const Flip1 = ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const Ord1 = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,';
const App = ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,k \\Ps j_0,j_0 \\Os,'; // 73 on first pair
const Ord2 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,'; // restore j Ps via copy-id / sym, = P4

console.log('\ndup path:');
const dp = [A17, Dup, Flip1, Ord1, App];
for (let i = 0; i < dp.length - 1; i++) console.log(i, just(17, dp[i]!, dp[i + 1]!) ?? 'FAIL');
console.log('App->P4ish', just(17, App, P4));
console.log('App->B', just(17, App, B17));
console.log('App undup kPs j0', just(17, App, ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,'));
console.log('then', just(17, ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', B17));

// Check 70 undup
console.log('undup70', just(17, Dup, A17));
