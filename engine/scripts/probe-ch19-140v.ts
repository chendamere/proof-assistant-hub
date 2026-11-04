import { just, stepsFor, fingerprint } from './ch19-lab';

console.log('iejr', just(140, `, i_1 \\Pe j_1, \\Tc c_1,`, `, \\Tc c_1,`));
console.log('iejr alone', just(140, `, i_1 \\Pe j_1,`, `,`));
console.log('nPe drop', just(140, `, i_1 \\nPe j_1, \\Tc c_2,`, `, \\Tc c_2,`));
console.log('inejr', just(140, `, i_1 \\nPe j_1,`, `,`));

// FAIL@13: push Pe Bb into each arm via create-copy of Bb then focus
{
  const s = stepsFor(140, 'flat');
  const L = s[13]!;
  const R = s[14]!;
  // Copy Pe Bb into then-arm first?
  const m1 = L.replace(
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}'
  );
  console.log('\ncopy PeBb into then-then', just(140, L, m1));

  // Use atom-into-rel: Pe Bb past nothing — try commonArmFactor reverse?
  console.log('L→R derived helpers already?', just(140, L, R));

  // Stepwise: create-copy Pe Bb (46 style for Bb?), distribute via null-17 analog for Pe Bb
  console.log(
    'PeBb into Pu Bb both arms',
    just(
      140,
      `, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,},`,
      `, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Tc a,}{, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Tc b,},`
    )
  );
}

// Check commonArmFactor for pushing trailing Bb into arms
{
  const s = stepsFor(140, 'flat');
  const { matchesCommonArmFactor, matchesCaseFocusOrMerge, matchesAtomIntoRelBbTrailing } =
    await import('../src/inferenceRules/caseFocus');
  const L = s[13]!;
  const R = s[14]!;
  console.log('commonArm', matchesCommonArmFactor(L, R));
  console.log('caseFocus', matchesCaseFocusOrMerge(L, R));
  console.log('atomTrail', matchesAtomIntoRelBbTrailing(L, R));
}
