import { just, stepsFor, fingerprint, ensure } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[15]!;
const R = s[16]!;
console.log('L15', JSON.stringify(L));
console.log('R16', JSON.stringify(R));

// commonArm on exact
console.log(
  'push both exact',
  just(
    140,
    L,
    R
  )
);

// Try one Pne at a time into outer
const m1 = ensure(L).replace(
  ',i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}',
  ',j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2,'
);
// that's wrong structurally

const {
  matchesCommonArmFactor,
  matchesDerivedBbTransition,
} = await import('../src/inferenceRules/caseFocus');
console.log('common L→R', matchesCommonArmFactor(L, R));
console.log('derived L→R', matchesDerivedBbTransition(L, R));

// Build R-like by pushing into outer arms only first
const mid = `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},`;
console.log('L→mid', just(140, L, mid));
console.log('common L mid', matchesCommonArmFactor(L, mid));

// 16 adjacent subst
console.log('\n16 adj');
console.log(
  just(140, `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu,`, `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,`)
);
console.log(
  just(140, `, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2,`, `, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2,`)
);
console.log(
  just(140, `, j_1 \\Pne j_2, j_1 \\Pu,`, `, j_1 \\Pne j_2, j_2 \\Pu,`)
);
console.log(
  just(140, `, i_1 \\Pne i_2, i_1 \\nPu,`, `, i_1 \\Pne i_2, i_2 \\nPu,`)
);
console.log(
  just(140, `, j_1 \\Pne j_2, j_1 \\nPu,`, `, j_1 \\Pne j_2, j_2 \\nPu,`)
);
