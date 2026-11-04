import { just, ensure, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');
console.log('n', s.length);
console.log('S14', ensure(s[14]!));
console.log('S15', ensure(s[15]!));
console.log('S16', ensure(s[16]!));
console.log('S17', ensure(s[17]!));
console.log('S18', ensure(s[18]!));
console.log('S19', ensure(s[19]!));

const mid = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`
);
console.log('14->mid', just(145, s[14]!, mid));
console.log('fp14', fingerprint(s[14]!));
console.log('fails', [...Array(s.length - 1).keys()].filter((i) => !just(145, s[i]!, s[i + 1]!)).join(','));
