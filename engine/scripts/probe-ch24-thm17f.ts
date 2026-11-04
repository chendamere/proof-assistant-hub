import { just, fingerprint } from './ch24-lab';

// hop5 path
const A5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\Os,Del(j),';
const M5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\Ps j_0,j_0 \\Os,Del(j),';
const B5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('hop5', just(17, A5, M5), just(17, M5, B5));

// hop7: A has duplex j_0 nPs j
const A7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const B7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';

// add k nPs j then drop one j_0 nPs j
const M7a = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';
const M7b = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),';
const M7c = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';

console.log('A7->M7a', just(17, A7, M7a));
console.log('M7a->B7', just(17, M7a, B7));
console.log('A7->M7b', just(17, A7, M7b));
console.log('M7b->B7', just(17, M7b, B7));
console.log('M7a->M7c', just(17, M7a, M7c));
console.log('M7c->B7', just(17, M7c, B7));

// From single j_0 nPs + k Ps derive k nPs
const single = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('single->add knPs', just(17, single, M7c));

// hop10: drop many atoms at once
const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('\nhop10', just(17, A10, B10));
// drop one at a time
let cur = A10;
const drops = ['j \\nPu', 'j \\Pn j_0', 'j \\Pnm j_0', 'j_0 \\nPs j'];
for (const d of drops) {
  const items = cur.replace(/^,/, '').replace(/,$/, '').split(',').map((x) => x.trim()).filter(Boolean);
  // fragile split - use just with manual
}
const path10 = [
  A10,
  ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
];
for (let i = 0; i < path10.length - 1; i++) {
  console.log('10', i, just(17, path10[i]!, path10[i + 1]!) ?? 'FAIL', fingerprint(path10[i + 1]!));
}
