import { just, fingerprint } from './ch24-lab';

const A4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,';
const Dup = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,j \\nPn m,Del(j),k \\Os,';
const B4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';

// Separate the two nPn - move one away then 126
const Sep = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),j \\nPn m,k \\Os,';
console.log('Dup->Sep', just(23, Dup, Sep));
console.log('Sep->B4ish', just(23, Sep, ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,m \\nPs k,Del(j),j \\nPn m,k \\Os,'));
console.log('that->B4', just(23, ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,m \\nPs k,Del(j),j \\nPn m,k \\Os,', B4));

// Bare duplex 126
console.log('bare dup', just(23, ',j \\Pn k,j \\nPn m,j \\nPn m,', ',j \\Pn k,j \\nPn m,m \\nPs k,'));
console.log('bare single keep?', just(23, ',j \\Pn k,j \\nPn m,', ',j \\Pn k,j \\nPn m,m \\nPs k,'));
console.log('bare replace', just(23, ',j \\Pn k,j \\nPn m,', ',j \\Pn k,m \\nPs k,'));

// Maybe 126 right side is m nPs j (literal j as first Pn arg's partner)? Re-read rule
import { theorems } from '../../src/data/theorems';
const r = theorems.find((t) => t.id.includes('126-injinnm'));
console.log('rule126', r?.leftSide, '=>', r?.rightSide);

const r124 = theorems.find((t) => t.id.includes('124-injmnnj'));
console.log('rule124', r124?.leftSide, '=>', r124?.rightSide);
