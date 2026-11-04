import { just, fingerprint } from './ch24-lab';

function join(a: string[]) {
  return ',' + a.join(',') + ',';
}
function swap(a: string[], i: number) {
  const b = a.slice();
  [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
  return b;
}

const start = [
  'm \\nPs j',
  'j \\Oc k',
  'k \\On',
  'j \\nPu',
  'j \\Pn k',
  'j \\Pnm k',
  'k \\nPs j',
  'j \\nPn m',
  'm \\nPs k',
  'Del(j)',
  'k \\Os',
];
const goal = [
  'j \\Oc k',
  'k \\On',
  'j \\nPu',
  'j \\Pn k',
  'j \\Pnm k',
  'j \\nPn m',
  'm \\nPs j',
  'k \\nPs j',
  'm \\nPs k',
  'Del(j)',
  'k \\Os',
];

let cur = start.slice();
const path = [join(cur)];
const next1 = swap(cur, 6);
console.log('nPn left', just(23, join(cur), join(next1)) ?? 'FAIL');
cur = next1;
path.push(join(cur));

for (let i = 0; i < 6; i++) {
  const next = swap(cur, i);
  const j = just(23, join(cur), join(next));
  console.log('bub', i, cur[i], '<->', cur[i + 1], j ?? 'FAIL');
  if (!j) break;
  cur = next;
  path.push(join(cur));
}
console.log('match', fingerprint(join(cur)) === fingerprint(join(goal)));
console.log('cur ', fingerprint(join(cur)));
console.log('goal', fingerprint(join(goal)));

// hop12
const A12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),m \\nPs k,k \\Os,';
const B12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
const q = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\nPu,m \\nPs k,k \\Os,',
  B12,
];
console.log('\nhop12:');
for (let i = 0; i < q.length - 1; i++) console.log(i, just(23, q[i]!, q[i + 1]!) ?? 'FAIL');

// hop14: m nPs k -> m nPs j with k Ps j
const A14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,';
const B14 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs j,k \\Os,';
console.log('\nhop14 direct', just(23, A14, B14));
// flip k Ps j to j Ps k, then 74: j Ps k, m nPs k? 74 needs i Ps j, j nPs m
// With i=j, j=k, m=m: j Ps k, k nPs m => j Ps k, j nPs m — wrong
// Want m nPs k + k Ps j => m nPs j. That's nPs then Ps chain.
// swap-5: i nPs j, j Ps k reorder. 
// Try: reorder to m nPs k, k Ps j then...
const M14a = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Ps j,k \\Os,';
console.log('A14->M14a', just(23, A14, M14a));
console.log('M14a->add', just(23, M14a, ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Ps j,m \\nPs j,k \\Os,'));
console.log(
  'chain rule?',
  just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs k,k \\Ps j,m \\nPs j,')
);
console.log('replace?', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'));
