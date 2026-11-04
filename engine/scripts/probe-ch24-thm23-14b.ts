import { just, fingerprint } from './ch24-lab';

const A14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,';
const B14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs j,k \\Os,';

const p = [
  A14,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,k \\nPs m,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,j \\nPs m,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\Ps k,m \\nPs j,k \\Os,',
  B14,
];
for (let i = 0; i < p.length - 1; i++) {
  console.log(i, just(23, p[i]!, p[i + 1]!) ?? 'FAIL', fingerprint(p[i + 1]!));
}
