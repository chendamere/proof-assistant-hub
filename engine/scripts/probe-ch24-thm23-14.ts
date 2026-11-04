import { just, fingerprint } from './ch24-lab';

const A14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,';
const B14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs j,k \\Os,';

// Via j Ps k from flip, then subst copy
const p = [
  A14,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,m \\nPs j,k \\Os,', // subst?
  B14,
];
for (let i = 0; i < p.length - 1; i++) console.log(i, just(23, p[i]!, p[i + 1]!) ?? 'FAIL');

console.log('subst bare', just(23, ',j \\Oc k,j \\Ps k,m \\nPs k,', ',j \\Oc k,j \\Ps k,m \\nPs j,'));
console.log('subst2', just(23, ',j \\Ps k,m \\nPs k,', ',j \\Ps k,m \\nPs j,'));

// Duplex m nPs j then somehow absorb k
const d = [
  A14,
  ',m \\nPs j,m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,',
  ',m \\nPs j,m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,k \\Os,', // drop m nPs k?
];
console.log('dup', just(23, d[0]!, d[1]!));
console.log('drop k', just(23, d[1]!, d[2]!));

// Library: i nPs j when j Ps k and i nPs k
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
for (const r of [...axioms, ...theorems]) {
  const L = r.leftSide;
  const R = r.rightSide;
  if (L.includes('\\nPs') && L.includes('\\Ps') && R.includes('\\nPs') && L.length < 70) {
    if ((R.match(/\\nPs/g) || []).length >= (L.match(/\\nPs/g) || []).length) {
      if (L !== R) console.log(r.id, '\n ', L, '\n ', R);
    }
  }
}
