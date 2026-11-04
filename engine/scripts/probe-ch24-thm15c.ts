import { just, fingerprint } from './ch24-lab';

// hop5 drop both dm nPs j and dn nPs j via connectivity-199 reverse one at a time
const A5 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\nPs j,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,';
const B5 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,';

// After hop2 style positions - try matching the form idmmnsj expects
// Rule 199: likely i Od t => i nPs t or m Od dm, m nPs j => dm nPs j
const path5 = [
  A5,
  // move dm nPs next to m Od
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  // drop dm nPs
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  // move dn nPs next to n Od  
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  B5,
];

// Simpler: from hop2 mid form which had them adjacent
const path5b = [
  A5,
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  B5,
];

const path5c = [
  A5,
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  B5,
];

for (const [name, path] of [
  ['5a', path5],
  ['5b', path5b],
  ['5c', path5c],
] as const) {
  console.log('\n', name);
  for (let i = 0; i < path.length - 1; i++) {
    console.log(i, just(15, path[i]!, path[i + 1]!) ?? 'FAIL');
  }
}

// Also verify hop2 two-step and hop10 two-step as full replacement
const A2 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,';
const M2 = ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,';
const B2 = ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,';
console.log('\nhop2', just(15, A2, M2), just(15, M2, B2));

const A10 = ',n \\nPs j,m \\nPs j,Del(j),m \\Od dm,n \\Od dn,dm \\Pe dn,dm \\Os,dn \\Os,';
const M10 = ',m \\nPs j,n \\nPs j,Del(j),m \\Od dm,n \\Od dn,dm \\Pe dn,dm \\Os,dn \\Os,';
const B10 = ',m \\nPs j,n \\nPs j,Del(j),m \\Ps n,';
console.log('hop10', just(15, A10, M10), just(15, M10, B10));
