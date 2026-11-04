import { just, fingerprint } from './ch24-lab';

const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const p = [
  A10,
  // flip nPs
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop nPs keep Pnm (160)
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop Pnm (172)
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop Pn (322)
  ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // drop nPu (thm1)
  B10,
];
for (let i = 0; i < p.length - 1; i++) {
  console.log(i, just(17, p[i]!, p[i + 1]!) ?? 'FAIL', fingerprint(p[i + 1]!));
}
