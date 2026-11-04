import { just, fingerprint } from './ch24-lab';

const B12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
const after88 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,';
console.log('after88->B12', just(23, after88, B12)); // thm0 direct?

const p = [
  after88,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\nPu,m \\nPs k,k \\Os,',
];
console.log('88->swap nPu Del', just(23, after88, p[1]!));

// Use thm0: j nPu, Del <=> Del when? left j nPu, Del => Del (drop nPu)
console.log('thm0 bare', just(23, ',j \\nPu,Del(j),', ',Del(j),'));
console.log('thm0 with Pn', just(23, ',j \\Pn k,j \\nPu,Del(j),', ',j \\Pn k,Del(j),'));
console.log('thm0 context', just(23, after88, B12));

// Maybe drop nPu BEFORE reordering Pn - when nPu is with Del from earlier state
const after172 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
const dropNpuFirst =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,'; // = B12 but need drop nPu with Pn present
console.log('172->move nPu to Del', just(23, after172, ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,'));
console.log('then thm0', just(23, ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,', B12));

// Full corrected
const A12 =
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),m \\nPs k,k \\Os,';
const full = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,',
  B12,
];
console.log('\nfull:');
for (let i = 0; i < full.length - 1; i++) console.log(i, just(23, full[i]!, full[i + 1]!) ?? 'FAIL');

// hop14: look at continuity 124 with Ps
// Or use copy through: m nPs k + k Ps j = m nPs j via subst when identical k~j from Ps
console.log('subst-identical?', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'));
console.log('with Oc', just(23, ',j \\Oc k,m \\nPs k,k \\Ps j,', ',j \\Oc k,m \\nPs j,k \\Ps j,'));
console.log('copy id', just(23, ',j \\Oc k,j \\Ps k,m \\nPs k,', ',j \\Oc k,j \\Ps k,m \\nPs j,'));
