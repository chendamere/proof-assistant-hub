import { just, fingerprint, hypFor, stepsFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;
const steps = stepsFor(38, 'then');

for (let i = 28; i <= 35; i++) {
  console.log(i, hop(steps[i]!, steps[i + 1]!) ?? 'FAIL');
  console.log(' ', fp(steps[i]!).includes('\\In \\Pn') ? 'Pn' : 'Ps', '->', fp(steps[i + 1]!).includes('\\In \\Pn') ? 'Pn' : 'Ps');
}

console.log('\n--- mini In ---');
const pairs: [string, string][] = [
  [',\\In \\Ps r_1,r_1 \\On,', ',r_1 \\On,\\In \\Pn r_1,'],
  [',\\In \\Ps r_1,r_1 \\On,', ',\\In \\Pn r_1,r_1 \\On,'],
  [',r_1 \\On,\\In \\Ps r_1,', ',r_1 \\On,\\In \\Pn r_1,'],
  [',\\In \\Ps r_1,r_1 \\On,r_1 \\Op,', ',\\In \\Pn r_1,r_1 \\On,r_1 \\Op,'],
  [',\\In \\Pn r_1,r_1 \\On,r_1 \\Op,', ',\\In \\Ps r_1,r_1 \\On,r_1 \\Op,'],
  [',\\In \\Pn r_1,r_1 \\Op,', ',\\In \\Ps r_1,r_1 \\Op,'],
  // with hyp context?
];
for (const [a, b] of pairs) console.log(hop(a, b), fp(a).slice(0, 40));

// Exact step 31->32 and 33->34 fragments
console.log('\n31', fp(steps[31]!));
console.log('32', fp(steps[32]!));
console.log('33', fp(steps[33]!));
console.log('34', fp(steps[34]!));
