import { stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[0]!;
const R = s[1]!;
const m1 = L.replace(
  '\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}',
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}'
);
const m2 = m1.replace(
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}',
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}'
);
console.log('fp L', fingerprint(L));
console.log('fp m1', fingerprint(m1));
console.log('fp m2', fingerprint(m2));
console.log('fp R', fingerprint(R));
console.log('m2==R?', fingerprint(m2) === fingerprint(R));
console.log('m2', JSON.stringify(m2));
console.log('R ', JSON.stringify(R));
console.log('check Lm1m2', checkPath(140, [L, m1, m2], null, false));
console.log('check Lm1R', checkPath(140, [L, m1, R], null, false));
