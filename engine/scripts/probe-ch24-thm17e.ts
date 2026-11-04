import { just, fingerprint } from './ch24-lab';

const A5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\Os,Del(j),';
const B5 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';

// via 160: add j nPs j_0 then flip?
const M1 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\Ps j_0,j_0 \\Os,Del(j),';
const M2 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j \\nPs j_0,k \\Ps j_0,j_0 \\Os,Del(j),';

console.log('A->M1', just(17, A5, M1)); // expect 160
console.log('M1->B', just(17, M1, B5));
console.log('M1->M2', just(17, M1, M2));
console.log('M2->B', just(17, M2, B5));

// Direct 160 with flipped vars in place?
console.log('A->B via?', just(17, A5, B5));

// Try: A -> add j nPs j_0 -> somehow get j_0 nPs j and drop j nPs
const M3 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('M1->M3', just(17, M1, M3));
console.log('M3->B', just(17, M3, B5));

// hop7: replace one j_0 nPs j with k nPs j (given k Ps j_0)
const A7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const B7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
console.log('\nhop7', just(17, A7, B7));
const mids7 = [
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\nPs j,k \\nPs j,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),', // drop one dup first?
];
for (const M of mids7) {
  console.log('7', fingerprint(M), just(17, A7, M), just(17, M, B7));
}

// Look up copy nPs through Ps
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  const t = r.leftSide + r.rightSide;
  if (/\\Ps/.test(t) && /\\nPs/.test(t) && /sim|\\\\nPs/.test(r.rightSide) && t.length < 180) {
    if ((r.leftSide.match(/\\nPs/g) || []).length < (r.rightSide.match(/\\nPs/g) || []).length) {
      console.log(r.id, r.leftSide, '=>', r.rightSide);
    }
  }
}
