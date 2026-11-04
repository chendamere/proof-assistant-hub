import { just, stepsFor } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[13]!;
const m1 = L.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);

// Focus outer else only first (before nesting push)
const fElse = m1.replace(
  '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}',
  '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,}'
);
console.log('focus else on m1', just(140, m1, fElse));

// Focus with replace_all false on else fragment only via unique context
const fElse2 = m1.replace(
  'i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  'i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1'
);
console.log('focus else2', just(140, m1, fElse2));

// Try derived: whole L→R14 as Pe-witness Bb distribute
const R = s[14]!;
console.log('L→R14', just(140, L, R));

// Add helper test: matches if Pe/nPe in arms and Pe Bb outside becomes Tc in arms
const { matchesDerivedBbTransition } = await import('../src/inferenceRules/caseFocus');
console.log('derived L→R', matchesDerivedBbTransition(L, R));
