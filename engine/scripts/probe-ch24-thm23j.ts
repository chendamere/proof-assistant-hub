import { just, fingerprint } from './ch24-lab';

// hop12 finish
const mid =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\nPu,m \\nPs k,k \\Os,';
const adj = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,';
const B12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
console.log('mid->adj', just(23, mid, adj)); // already had this as step3
console.log('from mid drop via adj to B', just(23, mid, B12));
const adj2 = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,j \\nPu,k \\Os,';
console.log('mid->adj2', just(23, mid, adj2));
console.log('adj2->B', just(23, adj2, B12));
const adj3 = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,j \\nPu,';
console.log('mid->adj3', just(23, mid, adj3));
console.log('adj3->B', just(23, adj3, B12));

// Full hop12
const A12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),m \\nPs k,k \\Os,';
const q = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\nPu,m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,j \\nPu,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,j \\nPu,',
  B12,
];
console.log('\nfull12:');
for (let i = 0; i < q.length - 1; i++) console.log(i, just(23, q[i]!, q[i + 1]!) ?? 'FAIL');

// hop14 via flip + 74 with roles
// A14 has k Ps j, m nPs k. Flip to j Ps k: then need m nPs k with j Ps k
// 74: i Ps j, j nPs m => i nPs m. Need j nPs m not m nPs k.
// Flip m nPs k to k nPs m first?
console.log('\nflip nPs', just(23, ',m \\nPs k,', ',k \\nPs m,'));
console.log(
  'then74',
  just(23, ',k \\Ps j,k \\nPs m,', ',k \\Ps j,k \\nPs m,') // noop
);
// 74 with i=k, j=j, m=m: need k Ps j, j nPs m
console.log('need j nPs m', just(23, ',k \\Ps j,m \\nPs k,', ',k \\Ps j,j \\nPs m,'));

// identical 74 replace form keeping Ps: 
const A14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,';
const B14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs j,k \\Os,';
const p14 = [
  A14,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,m \\nPs k,k \\Os,', // flip Ps
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,k \\nPs m,k \\Os,', // flip nPs
  // 74 doesn't fit. 
];
console.log('A14 flip Ps', just(23, A14, p14[1]!));
console.log('flip nPs', just(23, p14[1]!, p14[2]!));
