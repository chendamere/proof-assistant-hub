import { just, fingerprint } from './ch24-lab';

const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';

const path = [
  A17,
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,', // sym
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,', // reorder
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // 73 forward replaces j_0 Ps
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j_0 \\Os,', // reorder for rev73
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,', // rev73
  B17, // reorder
];

for (let i = 0; i < path.length - 1; i++) {
  console.log(i, just(17, path[i]!, path[i + 1]!) ?? 'FAIL', fingerprint(path[i + 1]!));
}

// hop10 - try dropping via known reverse rules one by one with correct order
const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';

// Drop Pnm via 160 reverse (has j_0 nPs j but 160 wants i Pnm j with i nPs j same orientation)
// 160: i Pnm j <=> sim, i nPs j. We have j Pnm j_0 and j_0 nPs j (flipped). 
// So: flip j_0 nPs to j nPs j_0, then reverse 160 drop Pnm and nPs together? 
// Reverse 160 removes i nPs when i Pnm present (or removes both?).

const h10 = [
  A10,
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // flip nPs
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // rev160 drops Pnm+nPs?
  ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop Pn via 322? 
  ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop nPu via Del axiom?
];
console.log('\nhop10:');
for (let i = 0; i < h10.length - 1; i++) {
  console.log(i, just(17, h10[i]!, h10[i + 1]!) ?? 'FAIL');
}
console.log('last->B', just(17, h10[h10.length - 1]!, B10));

// hop11 bubble k nPs to front
const A11 = B10;
const B11 = ',k \\nPs j,j \\Oc j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
const h11 = [
  A11,
  ',j \\Oc j_0,k \\nPs j,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,j \\Oc j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,',
];
console.log('\nhop11:');
for (let i = 0; i < h11.length - 1; i++) {
  console.log(i, just(17, h11[i]!, h11[i + 1]!) ?? 'FAIL');
}
console.log('eq B', fingerprint(h11[2]!) === fingerprint(B11));
