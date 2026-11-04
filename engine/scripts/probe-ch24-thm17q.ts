import { just, fingerprint } from './ch24-lab';

const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const withNpu = ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('drop nPu full', just(17, withNpu, B10));

const adj = ',j \\Oc j_0,j_0 \\On,k \\nPs j,j \\nPu,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('reorder nPu to Del', just(17, withNpu, adj));
console.log('adj drop', just(17, adj, B10));

// Full hop10 path
const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const p = [
  A10,
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // reorder Pn next to On
  ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop Pn
  ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // reorder nPu next to Del
  ',j \\Oc j_0,j_0 \\On,k \\nPs j,j \\nPu,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop nPu
  B10,
];
console.log('\nfull hop10:');
for (let i = 0; i < p.length - 1; i++) {
  console.log(i, just(17, p[i]!, p[i + 1]!) ?? 'FAIL');
}
