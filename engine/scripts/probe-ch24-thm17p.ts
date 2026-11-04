import { just, fingerprint, ensure } from './ch24-lab';

const A = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B = ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('direct', just(17, A, B));
console.log('simple', just(17, ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,Del(j),', ',j \\Oc j_0,j_0 \\On,Del(j),'));

// Maybe need Pn adjacent to Oc On
const A2 = ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('A->A2', just(17, A, A2));
console.log('A2->B', just(17, A2, B));
console.log('A2->B2', just(17, A2, ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));

// Drop nPu first then Pn
const C = ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('A->C drop nPu', just(17, A, C));
console.log('C->B10ish', just(17, C, ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));

// nPu first from earlier state with Pnm still?
const pre = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('pre drop nPu', just(17, pre, ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));
