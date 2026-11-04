import { just, fingerprint } from './ch24-lab';

const A4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,';
const Dup = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,j \\nPn m,Del(j),k \\Os,';
const B4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';

// Move one nPn left past Pn? or right past nothing
const paths = [
  [A4, Dup, ',m \\nPs j,j \\Oc k,k \\On,j \\nPn m,j \\Pn k,j \\nPn m,Del(j),k \\Os,', 
   ',m \\nPs j,j \\Oc k,k \\On,j \\nPn m,j \\Pn k,m \\nPs k,Del(j),k \\Os,',
   ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,'],
  [A4, Dup,
   ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,j \\nPn m,',
   ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,m \\nPs k,Del(j),k \\Os,j \\nPn m,',
   B4],
  // Without duplex: use 124 somehow?
];

for (const [pi, p] of paths.entries()) {
  console.log('\npath', pi);
  for (let i = 0; i < p.length - 1; i++) {
    console.log(i, just(23, p[i]!, p[i + 1]!) ?? 'FAIL');
  }
}

// Can we get m nPs k another way?
// From m nPs j and j related to k?
console.log('from m nPs j + j Pn k', just(23, ',m \\nPs j,j \\Pn k,', ',m \\nPs j,j \\Pn k,m \\nPs k,'));
console.log('74 style', just(23, ',m \\nPs j,j \\Ps k,', ',m \\nPs j,m \\nPs k,'));
console.log('via create On on k from Pn', just(23, A4, ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,k \\nPs j,Del(j),k \\Os,'));
