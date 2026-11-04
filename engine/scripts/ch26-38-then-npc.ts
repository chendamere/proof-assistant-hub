import { just, fingerprint, hypFor, stepsFor } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;
const steps = stepsFor(38, 'then');

console.log('=== forward nPc morph 5..15 ===');
for (let i = 5; i <= 15; i++) {
  const j = hop(steps[i]!, steps[i + 1]!);
  const L = fp(steps[i]!);
  const R = fp(steps[i + 1]!);
  const npc = (s: string) =>
    [...s.matchAll(/r_\d+ \\nPc r_\d+/g)].map((m) => m[0]).join('; ');
  console.log(i, j, '|', npc(L), '=>', npc(R));
}

console.log('\n=== reverse probes ===');
// 108 reverse
console.log(
  '108rev',
  hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_1 \\nPc r_2,')
);
console.log(
  '108fwd',
  hop(',r_1 \\Pc r_10,r_1 \\nPc r_2,', ',r_1 \\Pc r_10,r_10 \\nPc r_2,')
);
// dual for right side?
console.log(
  'right transfer',
  hop(',r_2 \\Pc r_20,r_1 \\nPc r_20,', ',r_2 \\Pc r_20,r_1 \\nPc r_2,')
);
console.log(
  'right transfer2',
  hop(',r_2 \\Pc r_20,r_1 \\nPc r_2,', ',r_2 \\Pc r_20,r_1 \\nPc r_20,')
);

// How was r2 nPc r10 created?
console.log('\n=== around r2 nPc r10 birth ===');
for (let i = 9; i <= 14; i++) {
  console.log(i, fp(steps[i]!));
}

// Fail 56 exact one-atom
const L56 = steps[56]!;
const R56 = steps[57]!;
console.log('\n56 L npc', fp(L56).match(/r_\d+ \\nPc r_\d+/g));
console.log('56 R npc', fp(R56).match(/r_\d+ \\nPc r_\d+/g));

// Try: first convert r2 nPc r10 via having r1 Pc r10 - maybe swap endpoints?
console.log(
  'swap ends',
  hop(',r_2 \\nPc r_10,', ',r_10 \\nPc r_2,')
);
console.log(
  'then 108rev',
  hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_1 \\nPc r_2,')
);
console.log(
  'Pne rename right of nPc',
  hop(',r_1 \\Pne r_2,r_2 \\nPc r_10,', ',r_1 \\Pne r_2,r_1 \\nPc r_10,')
);
console.log(
  'Pne rename left',
  hop(',r_1 \\Pne r_2,r_1 \\nPc r_20,', ',r_1 \\Pne r_2,r_2 \\nPc r_20,')
);
