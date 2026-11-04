import { just, fingerprint } from './ch24-lab';

// hop7 via Ps+nPs transitivity (identical ~72?)
const A7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const B7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';

// undup first
const U = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const Add = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';

console.log('A7->U', just(17, A7, U)); // reverse 71
console.log('U->Add', just(17, U, Add)); // transitivity 21510
console.log('Add->B7', just(17, Add, B7)); // reorder

// Or keep duplex, add, then undup
const DupAdd = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';
console.log('A7->DupAdd', just(17, A7, DupAdd));
console.log('DupAdd->Add', just(17, DupAdd, Add));
console.log('DupAdd->B7', just(17, DupAdd, B7));

// hop10 - drop using known rules
const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';

// Drop j nPu via Del property? Del implies j nPu already from thm1?
const p = [
  A10,
  // reverse 160: drop j_0 nPs j using Pnm? or drop Pnm using nPs
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // continuity 322 reverse: j Oc j_0, j_0 On <=> j Pn j_0 — but we need to DROP Pn
  B10,
];
// Better systematic: what can leave A10?
const cands = [
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop j_0 nPs
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop Pnm
  ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop nPu
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,', // drop Pn
];
console.log('\nhop10 from A:');
for (const M of cands) {
  console.log(just(17, A10, M) ?? 'FAIL', '->', fingerprint(M));
  console.log('  toB', just(17, M, B10));
}

// hop11 reorder
const A11 = B10;
const B11 = ',k \\nPs j,j \\Oc j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('\nhop11', just(17, A11, B11));
const M11 = ',j \\Oc j_0,k \\nPs j,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('11 mid', just(17, A11, M11), just(17, M11, B11));
const M11b = ',k \\nPs j,j \\Oc j_0,j_0 \\On,k \\Ps j_0,Del(j),j_0 \\Os,';
console.log('11 midb', just(17, A11, M11b), just(17, M11b, B11));

// hop13 drop j_0 On
const A13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
const B13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('\nhop13', just(17, A13, B13));
const M13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,j_0 \\Os,Del(j),k \\Ps j_0,'; // ?
console.log('mut?', just(17, A13, ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,j_0 \\Os,Del(j),k \\Ps j_0,'));
// mutation: m Ps j, m On, Del => drop On. Here j Ps j_0, j_0 On — wrong subject.
// create reverse for On+Os? j_0 On with j_0 Os nearby
console.log('create reverse On+Op?', just(17, A13, ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,j_0 \\On,'));

// hop17: k Ps j_0 -> k Ps j given j Ps j_0
const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';
console.log('\nhop17', just(17, A17, B17));
const M17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,';
console.log('17 add', just(17, A17, M17), just(17, M17, B17));
