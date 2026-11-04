import { just, stepsFor, fingerprint, ensure, hypFor } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;

console.log('hyp', hyp);

// nPs from Pc with Pus
const nps: [string, string][] = [
  [',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,'],
  [',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,r_1 \\nPs r_10,'],
  [',r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,', ',r_1 \\nPs r_10,r_1 \\nPu,r_10 \\Pu,'],
  [',r_1 \\Pc r_10,', ',r_1 \\Pc r_10,r_1 \\nPs r_10,'],
  [',r_1 \\Pc r_10,r_10 \\Pu,', ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\nPs r_10,'],
  [',r_1 \\nPu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_1 \\nPs r_10,'],
  [',r_10 \\Pu,r_1 \\Pc r_10,', ',r_10 \\Pu,r_1 \\nPs r_10,'],
  // 196 dual keep Pc?
  [',r_1 \\nPu,r_10 \\Pu,r_1 \\Ps r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,'],
  [',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Ps r_10,'],
];
console.log('=== nPs ===');
for (const [a, b] of nps) console.log(hop(a, b), fp(a).slice(0, 50));

// In Pn <-> In Ps
console.log('\n=== In Pn/Ps ===');
console.log(hop(',\\In \\Pn r_1,', ',\\In \\Ps r_1,'));
console.log(hop(',\\In \\Ps r_1,', ',\\In \\Pn r_1,'));
console.log(hop(',\\In \\Pn r_1,r_1 \\On,', ',\\In \\Ps r_1,r_1 \\On,'));

// nPc rename via Pne
console.log('\n=== nPc rename ===');
const npc: [string, string][] = [
  [',r_1 \\Pne r_2,r_2 \\nPc r_10,', ',r_1 \\Pne r_2,r_2 \\nPc r_1,'],
  [',r_1 \\Pne r_2,r_1 \\nPc r_20,', ',r_1 \\Pne r_2,r_1 \\nPc r_2,'],
  [',r_2 \\nPc r_10,r_1 \\Pne r_2,', ',r_2 \\nPc r_1,r_1 \\Pne r_2,'],
  [',r_1 \\nPc r_20,r_1 \\Pne r_2,', ',r_1 \\nPc r_2,r_1 \\Pne r_2,'],
  // with Pc present
  [',r_1 \\Pc r_10,r_2 \\nPc r_10,r_1 \\Pne r_2,', ',r_1 \\Pc r_10,r_2 \\nPc r_1,r_1 \\Pne r_2,'],
];
for (const [a, b] of npc) console.log(hop(a, b), fp(a).slice(0, 55));

// drop nPs
console.log('\n=== drop nPs ===');
console.log(hop(',r_1 \\nPs r_10,', ','));
console.log(hop(',r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,', ',r_1 \\nPu,r_10 \\Pu,'));
console.log(hop(',r_1 \\Pc r_10,r_1 \\nPs r_10,', ',r_1 \\Pc r_10,'));
console.log(hop(',r_1 \\nPs r_10,r_10 \\Pu,r_1 \\nPu,', ',r_10 \\Pu,r_1 \\nPu,'));

// drop nPc
console.log('\n=== drop nPc ===');
console.log(hop(',r_2 \\nPc r_1,', ','));
console.log(hop(',r_1 \\nPc r_2,r_1 \\nPc r_2,', ',r_1 \\nPc r_2,'));
console.log(hop(',r_2 \\nPc r_1,r_1 \\nPc r_2,', ','));
console.log(hop(',r_1 \\Pne r_2,r_2 \\nPc r_1,r_1 \\nPc r_2,', ',r_1 \\Pne r_2,'));

// On Op reverse create (both sides)
console.log('\n=== On Op ===');
console.log(hop(',r_1 \\On,r_1 \\Op,r_2 \\On,r_2 \\Op,', ','));
console.log(hop(',r_1 \\On,r_1 \\Op,', ','));
console.log(hop(',r_1 \\Op,r_1 \\On,', ','));
