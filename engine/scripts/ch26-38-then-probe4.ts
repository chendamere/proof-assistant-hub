import { just, fingerprint, hypFor, stepsFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;

console.log('Ps,On -> On,Pn', hop(',\\In \\Ps r_1,r_1 \\On,', ',r_1 \\On,\\In \\Pn r_1,'));
console.log('On,Pn -> Ps,On', hop(',r_1 \\On,\\In \\Pn r_1,', ',\\In \\Ps r_1,r_1 \\On,'));
console.log('On,Pn -> On,Ps', hop(',r_1 \\On,\\In \\Pn r_1,', ',r_1 \\On,\\In \\Ps r_1,'));
console.log('Pn,On -> Ps,On', hop(',\\In \\Pn r_1,r_1 \\On,', ',\\In \\Ps r_1,r_1 \\On,'));
console.log('Pn,On -> On,Ps', hop(',\\In \\Pn r_1,r_1 \\On,', ',r_1 \\On,\\In \\Ps r_1,'));

// nPc rename - need Pc of the node being renamed?
console.log('\nnPc rename');
console.log(
  'with Pc',
  hop(
    ',r_1 \\Pc r_10,r_2 \\nPc r_10,r_1 \\Pne r_2,',
    ',r_1 \\Pc r_10,r_2 \\nPc r_1,r_1 \\Pne r_2,'
  )
);
console.log(
  'connectivity 64?',
  hop(',r_1 \\Pc r_10,r_2 \\nPc r_10,', ',r_1 \\Pc r_10,r_2 \\nPc r_1,')
);
console.log(
  '108 style',
  hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_1 \\nPc r_2,')
);
// From earlier successful hops 7-9: connectivity-64, 108, 14
console.log('step7 rule was 64 - show');
const steps = stepsFor(38, 'then');
console.log('7', fp(steps[7]!));
console.log('8', fp(steps[8]!));
console.log('hop78', hop(steps[7]!, steps[8]!));
console.log('8', fp(steps[8]!));
console.log('9', fp(steps[9]!));
console.log('hop89', hop(steps[8]!, steps[9]!));

// drop extra nPc - connectivity 105 dups
console.log('\ndrop nPc');
console.log(hop(',r_1 \\nPc r_2,r_1 \\nPc r_2,', ',r_1 \\nPc r_2,'));
console.log(hop(',r_2 \\nPc r_1,r_1 \\nPc r_2,', ',r_1 \\nPc r_2,'));
console.log(
  'with Pne',
  hop(',r_1 \\Pne r_2,r_2 \\nPc r_1,r_1 \\nPc r_2,', ',r_1 \\Pne r_2,r_1 \\nPc r_2,')
);
