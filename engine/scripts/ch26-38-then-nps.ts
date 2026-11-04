import { just, fingerprint, hypFor, stepsFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;

console.log('Ot create nPs', hop(',\\Ot i,', ',\\Ot i,i \\nPs j,'));
console.log('drop Ot leave nPs', hop(',\\Ot i,i \\nPs j,', ',i \\nPs j,'));
console.log('Ot create then drop', hop(',\\Ot r_1,', ',r_1 \\nPs r_10,'));

// 197 with temp Pu: convert nPu→Pu?
console.log('nPu to Pu?', hop(',r_1 \\nPu,', ',r_1 \\Pu,'));
console.log('dup then?', hop(',r_1 \\nPu,r_10 \\Pu,', ',r_1 \\nPu,r_1 \\Pu,r_10 \\Pu,'));

// Look at successful then hops near fail 4 for clues
const steps = stepsFor(38, 'then');
for (let i = 0; i < 10; i++) {
  const j = hop(steps[i]!, steps[i + 1]!);
  console.log(i, j ?? 'FAIL');
}

// Full context Ot path for fail 4
const L = steps[4]!;
console.log('\nL', fp(L));
{
  const mid1 = L.replace(/^,/, ',\\Ot r_1,');
  console.log('add Ot', hop(L, mid1));
}
{
  // insert Ot at end before trailing
  const mid1 = fp(L).replace(/,$/, '\\Ot r_1,');
  console.log('add Ot end', hop(L, mid1), mid1.slice(-40));
}

// Search: use IndependentItemReorder / any one-atom add that works
console.log('\n=== try 197 path ===');
// Need r1 Pu, r10 Pu, r1 nPc r10 to get nPs. We have r1 nPc r2 not r10.
console.log(
  '197',
  hop(',r_1 \\Pu,r_10 \\Pu,r_1 \\nPc r_10,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\nPs r_10,')
);
console.log(
  '197 from nothing add',
  hop(',r_1 \\Pu,r_10 \\Pu,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\nPs r_10,')
);
console.log(
  '197 rev keep both',
  hop(',r_1 \\Pu,r_10 \\Pu,r_1 \\nPs r_10,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\nPc r_10,')
);

// Maybe from r1 nPc r2 with Pne we can get r1 nPs r10? unlikely

// Check hyp application - does hyp allow adding Pne, and similarly something for nPs?
console.log('\nhyp left', hyp?.leftSide);
console.log('hyp right', hyp?.rightSide);
// hyp adds r1 Pne r2 at end - that's for the conclusion. For nPs?

// Try soft matching with braced subscripts like hyp
console.log(
  'braced',
  hop(
    ',r_1 \\nPu,r_{10} \\Pu,r_1 \\Pc r_{10},',
    ',r_1 \\nPu,r_{10} \\Pu,r_1 \\nPs r_{10},'
  )
);
