import { just, fingerprint } from './ch24-lab';

const A4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,';
const Dup = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,j \\nPn m,Del(j),k \\Os,';
const B4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
const Mid = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,j \\nPn m,Del(j),k \\Os,';

console.log('Dup->Mid 126', just(23, Dup, Mid));
console.log('Mid->B4', just(23, Mid, B4));
console.log('Dup->B4', just(23, Dup, B4));

// Reorder before 126: put Pn next to one nPn
const Ord = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),j \\nPn m,k \\Os,';
console.log('Dup->Ord', just(23, Dup, Ord));
console.log('Ord->B4', just(23, Ord, B4));

// hop14: search i nPs j, j Ps k
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (r.leftSide.includes('\\nPs') && r.leftSide.includes('\\Ps') && r.rightSide.includes('\\nPs') && r.leftSide.length < 55) {
    console.log(r.id, r.leftSide, '=>', r.rightSide);
  }
}

// Try: m nPs k, k Ps j => m nPs j via chain
console.log('subst', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs k,m \\nPs j,'));
console.log('subst2', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'));
console.log('flip first', just(23, ',k \\Ps j,m \\nPs k,', ',j \\Ps k,m \\nPs k,'));
console.log('then74', just(23, ',j \\Ps k,m \\nPs k,', ',j \\Ps k,m \\nPs j,')); // 74: i Ps j, j nPs m - need j as middle
// 74: i Ps j, j nPs m => i nPs m. With i=m? no. 
// Want: k Ps j is wrong direction. m nPs k, j Ps k? 
console.log('sym kPs', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs k,j \\Ps k,'));
// Then? m nPs k, j Ps k - not helpful
// Rule with nPs then Ps: i nPs j, j Ps m => i nPs m  
console.log('chain', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs j,'));
