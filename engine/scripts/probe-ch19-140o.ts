import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
let cur = s[4]!;
for (const [a, b] of [
  ['{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'],
  ['{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'],
] as const) {
  const nxt = cur.replace(a, b);
  if (!just(140, cur, nxt)) throw new Error('inner fail');
  cur = nxt;
}
const R = s[5]!;
console.log('inners done');

// dup Pe in then-then
const m1 = cur.replace(
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}',
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}'
);
console.log('dup Pe', just(140, cur, m1));

// factor one Pe out of nested Bb to outer then
const m2 = m1.replace(
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
  'i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
);
console.log('factor Pe out nested', just(140, m1, m2));

// PeCopy to false arm
const m3 = m2.replace('{, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}');
// wait - PeCopy needs Pe in true arm at same Bb level. True arm would be `i1 Pe j1, Bb{j1...}`
const m3b = m2.replace(
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}',
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\Pe j_1, i_1 \\nPu, j_1 \\Pu,}'
);
console.log('PeCopy', just(140, m2, m3b));

// reorder else Pe to end
const m4 = m3b.replace('{, i_1 \\Pe j_1, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}');
console.log('reorder else', just(140, m3b, m4));

// drop outer-then Pe (extra)
const m5 = m4.replace(
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}'
);
console.log('drop then Pe', just(140, m4, m5));
console.log('==R', fingerprint(m5) === fingerprint(R));
console.log('m5', m5);
console.log('R ', R);

// Try PeCopy directly from nested Pe without factoring - derived might see nested?
const d1 = cur.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('\ndirect PeCopy nested→else', just(140, cur, d1), fingerprint(d1) === fingerprint(R));
