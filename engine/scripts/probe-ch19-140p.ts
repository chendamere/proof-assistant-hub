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
  cur = cur.replace(a, b);
}
const R = s[5]!;

// After dup Pe, bubble Pe to front of then-then, then pull out via menbifi/74 style
const m1 = cur.replace(
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}',
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}'
);
console.log('dup', just(140, cur, m1));

const m2 = m1.replace(
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
  '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('bubble Pe front', just(140, m1, m2));
// stepwise bubble
let x = m1;
for (const nxt of [
  m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
  m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
]) {
  console.log(' mid', just(140, x, nxt));
}

const bubblePath = [
  m1,
  m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
  m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
];
// fix second step from first
bubblePath[2] = bubblePath[1]!.replace(
  '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}',
  '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('bubble path', checkPath(140, bubblePath, null, true));

const front = bubblePath[2]!;
// Now Pe at front of then-then. Pull out of j1 Bb - need Pe also in else of j1 Bb
const nestCopy = front.replace(
  '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
  '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
);
console.log('PeCopy into nested else', just(140, front, nestCopy));

const extract = nestCopy.replace(
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
  'i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
);
console.log('74 extract from nested', just(140, nestCopy, extract));

const peCopyOuter = extract.replace(
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}',
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('PeCopy outer', just(140, extract, peCopyOuter));

const dropExtra = peCopyOuter.replace(
  '{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}',
  '{, \\Bb{if(j_1 \\Pu)}'
);
console.log('drop outer then Pe', just(140, peCopyOuter, dropExtra));
console.log('==R', fingerprint(dropExtra) === fingerprint(R));
