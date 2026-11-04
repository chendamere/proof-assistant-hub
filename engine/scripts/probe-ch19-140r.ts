import { just, stepsFor, fingerprint } from './ch19-lab';

// Reconstruct peCopyOuter state
const s = stepsFor(140, 'flat');
let cur = s[4]!;
for (const [a, b] of [
  ['{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'],
  ['{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'],
  ['{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}'],
  [
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}',
  ],
  [
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}',
  ],
  [
    '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
  ],
  [
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
    'i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
  ],
  [
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}',
  ],
] as const) {
  cur = cur.replace(a, b);
}
const R = s[5]!;

// Push outer Pe into nested then (merge) — both then arms have Pe at front then 74 extract removes from nested? 
const pushIn = cur.replace(
  '{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}',
  '{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('push Pe into nested then', just(140, cur, pushIn));

// 74 reverse at outer: both arms have Pe → extract Pe outside entirely, then drop one via 46 reverse, push back only into else?
const extractOuter = cur.replace(
  '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}',
  'i_1 \\Pe j_1, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}'
);
console.log('74 extract outer', just(140, cur, extractOuter));

// After extract, else lost Pe - then 74 push back: puts Pe in BOTH arms again. Same problem.

// Use iejr: drop Pe next to Pe Bb when Pe is redundant with Bb condition?
console.log(
  'drop Pe before Pe Bb',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,},`,
    `, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,},`
  )
);

// Move outer then Pe past nested Bb to trail, then iejr with Pe Bb?
const trail = cur.replace(
  '{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }',
  '{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, i_1 \\Pe j_1, }'
);
console.log('trail Pe in then', just(140, cur, trail));

// common-arm factor reverse? 
console.log('cur→R derived?', just(140, cur, R));
console.log('fp', fingerprint(cur) === fingerprint(R));

// Maybe book step 4→5 is OK as multi-change if we add a derived helper for "introduce Pe/nPe into Pu case arms from null-62/63 + PeCopy"
// For now: apply FAIL@0/@2 mids and a derived helper for FAIL@4

console.log('\n=== check matchesPeDrop ===');
const { matchesPeDropBothArmsWithWitness, matchesPeCopyIntoPuFalseArm } = await import(
  '../src/inferenceRules/caseFocus'
);
console.log('PeDrop cur→R', matchesPeDropBothArmsWithWitness(cur, R));
console.log('PeDrop R→cur', matchesPeDropBothArmsWithWitness(R, cur));
console.log('PeCopy cur→R', matchesPeCopyIntoPuFalseArm(cur, R));
console.log('PeCopy R→cur', matchesPeCopyIntoPuFalseArm(R, cur));
