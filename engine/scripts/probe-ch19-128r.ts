import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

// Start from actual L, apply Pe-sym via string surgery matching L's exact spacing
console.log('L', L);
const m1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('L→m1', just(128, L, m1));
console.log('nested changed?', m1 !== L, m1.includes('j_0 \\Pe i_0'));

const m2 = m1.replace('\\Bb{if(j_0 \\Pe i_0)}', '\\Bb{if(j_1 \\Pe i_0)}');
console.log('m1→m2', just(128, m1, m2));
console.log('m2 nest', m2.includes('j_1 \\Pe i_0'));

const m3 = m2.replace('\\Bb{if(j_1 \\Pe i_0)}', '\\Bb{if(i_0 \\Pe j_1)}');
console.log('m2→m3', just(128, m2, m3));
console.log('m3→R', just(128, m3, R), ensure(m3) === ensure(R));

// Also try: first swap Ps in true arm using L as base
const L2 = L.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}'
);
console.log('L→L2 swap Ps', just(128, L, L2));
const L2m1 = L2.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os',
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os'
);
// only first nested - careful: outer also has i0 Pe j0
// Replace only the INNER one: after j_0 Ps j_1, i_0 Ps i_1,
const L2m1b = L2.replace(
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}',
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(j_0 \\Pe i_0)}'
);
console.log('L2→L2m1b', just(128, L2, L2m1b));
const L2m2 = L2m1b.replace(
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(j_0 \\Pe i_0)}',
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(j_1 \\Pe i_0)}'
);
console.log('L2m1b→L2m2', just(128, L2m1b, L2m2));
