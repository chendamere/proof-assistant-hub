import { just, stepsFor, ensure, fingerprint } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[2]!;
const R = s[3]!;
const a1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}');
const cand = a1.replace(
  '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}',
  '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}'
);
console.log('a1', JSON.stringify(a1));
console.log('cand', JSON.stringify(cand));
console.log('R', JSON.stringify(R));
console.log('fp a1', fingerprint(a1));
console.log('fp cand', fingerprint(cand));
console.log('fp R', fingerprint(R));
console.log('a1→cand', just(140, a1, cand));
console.log('a1→R', just(140, a1, R));

// Maybe else arm is `{,}` with trailing issues - try matching exact substring from a1
const idx = a1.indexOf('\\Bb{if(j_1 \\Pu)}');
console.log('slice', JSON.stringify(a1.slice(idx, idx + 80)));

// Try with space variants from R
console.log('R slice', JSON.stringify(R.slice(R.indexOf('\\Bb{if(j_1 \\Pu)}'), R.indexOf('\\Bb{if(j_1 \\Pu)}') + 90)));

// Direct replace using exact R's inner Bb
const innerL = '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}';
const innerR = '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}';
console.log('has innerL', a1.includes(innerL));
console.log('bare again', just(140, innerL, innerR));

// What if we need `{,},` vs `{,}` - look at chars after else
const i2 = a1.indexOf(innerL);
console.log('after', JSON.stringify(a1.slice(i2 + innerL.length, i2 + innerL.length + 10)));
