import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[2]!;
const R = s[3]!;

console.log('Bb↔Blb empty', just(140, `\\Bb{if(j_1 \\Pu)}{,}{,}`, `\\Blb{if(j_1 \\Pu)}{,}{,}`));
console.log('Bb↔Blb filled', just(140, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`, `\\Blb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`));

// path: Bb empty → Blb empty → Blb filled (lbifiu) → Bb filled
const p1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Blb{if(j_1 \\Pu)}{,}{,}');
const p2 = p1.replace('\\Blb{if(j_1 \\Pu)}{,}{,}', '\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}');
const p3 = p2.replace('\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
console.log('L→p1 Bb→Blb', just(140, L, p1));
console.log('p1→p2 lbifiu', just(140, p1, p2));
console.log('p2→p3 Blb→Bb', just(140, p2, p3));
console.log('p3→R', just(140, p3, R), ensure(p3) === ensure(R));

// alt: fill then, convert to Blb, fill via something, convert back
const a1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}');
const a2 = a1.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}', '\\Blb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}');
const a3 = a2.replace('\\Blb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}', '\\Blb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
const a4 = a3.replace('\\Blb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
console.log('\na path');
console.log('L→a1', just(140, L, a1));
console.log('a1→a2', just(140, a1, a2));
console.log('a2→a3', just(140, a2, a3));
console.log('a3→a4', just(140, a3, a4));
console.log('a4→R', ensure(a4) === ensure(R));

// search: what justifies introducing nPu into empty false arm?
console.log('\nbare bifiu empty else', just(140, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}`, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`));
console.log(
  'bare bifiu with comma',
  just(140, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}`, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,j_1 \\nPu,}`)
);
console.log(
  'thm0 style',
  just(140, `\\Bb{if(j_1 \\Pu)}{,}{,}`, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`)
);

// reverse of dropping both?
console.log(
  'drop both reverse?',
  just(140, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`, `\\Bb{if(j_1 \\Pu)}{,}{,}`)
);
