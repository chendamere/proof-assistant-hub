import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[22]!;
const R = s[23]!;

const a1 = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
const a2 = a1.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
console.log('a1', just(140, L, a1));
console.log('a2', just(140, a1, a2));
console.log('a2', a2);

const a3 = a2.replace('{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{,}{,}, }', '{, \\Bb{if(j_1 \\Pu)}{,}{,}, }');
console.log('drop i1 Pu', just(140, a2, a3));
const a4 = a3.replace('{, \\Bb{if(j_1 \\Pu)}{,}{,}, }', '{,}');
console.log('drop empty Bb', just(140, a3, a4));
console.log('==R', fingerprint(a4) === fingerprint(R));

// alt order: drop i1 Pu first via 52
const b1 = L.replace('{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }', '{, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }');
console.log('\nb1 drop i1', just(140, L, b1));
const b2 = b1.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
console.log('b2', just(140, b1, b2));
const b3 = b2.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
console.log('b3', just(140, b2, b3));
const b4 = b3.replace('{, \\Bb{if(j_1 \\Pu)}{,}{,}, }', '{,}');
console.log('b4 drop empty', just(140, b3, b4));
console.log('b4==R', fingerprint(b4) === fingerprint(R));
console.log('path', checkPath(140, [L, b1, b2, b3, b4], null, true));
