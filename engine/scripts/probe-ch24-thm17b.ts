import { just, fingerprint } from './ch24-lab';

const start = ',j \\Pn k,Del(j),';
const B0 = ',j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,Del(j),';

// hop0 mids
const mids0 = [
  ',j \\Oc j_0,j \\Pn j_0,j_0 \\Os,Del(j),', // empty ring style without k
  ',j \\Oc j_0,j_0 \\On,j_0 \\Ps k,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,j \\Pn k,Del(j),',
  ',j \\Pn k,j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j \\Pn k,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\Pn k,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j_0 \\Ps k,k \\Ps j_0,j_0 \\Os,Del(j),',
];
console.log('0->B', just(17, start, B0));
for (const M of mids0) {
  const a = just(17, start, M);
  const b = just(17, M, B0);
  if (a || b) console.log(fingerprint(M), 'S->', a, '->B', b);
}

// Search library
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter((r) => {
  const t = r.leftSide + r.rightSide;
  return /\\Pn/.test(t) && /\\Oc/.test(t) && /\\On/.test(t);
});
console.log('\nPn+Oc+On rules', hits.length);
for (const r of hits.slice(0, 25)) {
  console.log(r.id);
  console.log(' L', r.leftSide.slice(0, 100));
  console.log(' R', r.rightSide.slice(0, 100));
}
