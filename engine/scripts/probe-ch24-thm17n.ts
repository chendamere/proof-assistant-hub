import { just, fingerprint } from './ch24-lab';

const A10 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
const B10 = ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';

// After flip:
const F = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
// rev160 should: with j Pnm j_0 and j nPs j_0, remove nPs (keep Pnm) or remove both?
console.log('F->drop nPs keep Pnm', just(17, F, ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));
console.log('F->drop Pnm keep nPs', just(17, F, ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));
console.log('F->drop both', just(17, F, ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));

// 172 dropped Pnm earlier while keeping j_0 nPs - from A10 directly
console.log('A10 drop Pnm', just(17, A10, ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));

// Continue from that:
const D1 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,';
// drop j_0 nPs via 199? needs Od. Or flip and 160 without Pnm - can't.
// drop Pn via 322 reverse: j Oc j_0, j_0 On <=> j Pn j_0. So having both Oc+On+Pn is redundant?
console.log('D1 drop Pn', just(17, D1, ',j \\Oc j_0,j_0 \\On,j \\nPu,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));
console.log('D1 drop nPs', just(17, D1, ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));
console.log('D1 drop nPu', just(17, D1, ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,'));

// 322: j Oc j_0, j_0 On <=> sim, j Pn j_0. Reverse removes Oc+On adding Pn, or removes Pn adding Oc+On.
// Forward from Pn adds Oc+On. So from Oc+On+Pn we can drop Pn (reverse of adding Pn from Oc+On)?
console.log('drop Pn via 322', just(17, ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,Del(j),', ',j \\Oc j_0,j_0 \\On,Del(j),'));
console.log('drop Oc On via 322', just(17, ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,Del(j),', ',j \\Pn j_0,Del(j),'));

// nPu: Del(j) <=> j nPu, Del(j) from thm1. So can drop j nPu when Del present
console.log('drop nPu via thm1', just(17, ',j \\nPu,Del(j),', ',Del(j),'));
console.log('add nPu', just(17, ',Del(j),', ',j \\nPu,Del(j),'));
