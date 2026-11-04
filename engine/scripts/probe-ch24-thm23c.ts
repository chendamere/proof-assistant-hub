import { just, fingerprint, stepsFor } from './ch24-lab';

const s = stepsFor(23, 'flat');
const A4 = s[4]!;
const B4 = s[5]!;
console.log('A4', fingerprint(A4));
console.log('B4', fingerprint(B4));
console.log('direct', just(23, A4, B4));

// 126: j Pn k, j nPn m => j Pn k, m nPs k
console.log('bare', just(23, ',j \\Pn k,j \\nPn m,', ',j \\Pn k,m \\nPs k,'));
console.log('keep nPn', just(23, ',j \\Pn k,j \\nPn m,', ',j \\Pn k,j \\nPn m,m \\nPs k,'));
console.log('in context', just(23, A4, ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,'));

// Check rule 124 too
console.log('124', just(23, ',j \\Pn k,m \\nPn k,', ',j \\Pn k,m \\nPs j,'));

// hop8: add k nPs j via 160 from Pnm
const A8 = s[8]!;
const B8 = s[9]!;
console.log('\nhop8', fingerprint(A8));
console.log(fingerprint(B8));
const M8 = ',m \\nPs j,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
console.log('A8->M8 160', just(23, A8, M8));
console.log('M8->B8 flip', just(23, M8, B8));

// hop9 reorder - bubble
console.log('\nhop9', just(23, B8, s[10]!));

// hop12 drop like thm17 hop10
const A12 = s[12]!;
const B12 = s[13]!;
console.log('\nhop12', fingerprint(A12));
console.log(fingerprint(B12));

// hop14: m nPs k -> m nPs j given k Ps j
const A14 = s[14]!;
const B14 = s[15]!;
console.log('\nhop14', fingerprint(A14));
console.log(fingerprint(B14));
console.log('74?', just(23, ',k \\Ps j,m \\nPs k,', ',k \\Ps j,m \\nPs j,'));
console.log('in ctx', just(23, A14, B14));
const M14 = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,m \\nPs j,k \\Os,';
console.log('add then drop', just(23, A14, M14), just(23, M14, B14));
