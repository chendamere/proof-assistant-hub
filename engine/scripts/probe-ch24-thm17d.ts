import { just, fingerprint } from './ch24-lab';

// hop0 known
const S = ',j \\Pn k,Del(j),';
const M0 = ',j \\Oc j_0,j_0 \\On,j_0 \\Ps k,j_0 \\Os,Del(j),';
const B0 = ',j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('hop0', just(17, S, M0), just(17, M0, B0));

// hop5: add j_0 nPs j given j Pnm j_0
const A5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\Os,Del(j),';
const B5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('\nhop5 direct', just(17, A5, B5));
const mids5 = [
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pnm j_0,j_0 \\nPs j,j \\Pn j_0,k \\Ps j_0,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),',
];
for (const M of mids5) {
  console.log('5', fingerprint(M), just(17, A5, M), just(17, M, B5));
}

// Search Pnm -> nPs rules
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
const all = [...axioms, ...definitions, ...theorems];
for (const r of all) {
  const t = r.leftSide + '=>' + r.rightSide;
  if (/Pnm/.test(t) && /nPs/.test(t) && t.length < 200) {
    console.log(r.id, '\n ', r.leftSide, '\n ', r.rightSide);
  }
}
