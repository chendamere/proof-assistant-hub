import { just, hypFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};

const L =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\nPc r_1,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';
const R =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';

console.log('undup nPc', hop(
  ',r_1 \\nPc r_2,r_1 \\nPc r_2,',
  ',r_1 \\nPc r_2,',
));
console.log('undup in full - drop one nPc r2', hop(
  L,
  L.replace(/r_1 \\nPc r_2,r_1 \\nPc r_2/, 'r_1 \\nPc r_2'),
));

// 108rev path to undo creation, then we're at pre-56 state which had r2 nPc r10 - still need drop
// Reverse of 56 completely lands at state before 56 which still has those nPcs - then drop differently?

// Try: convert r2 nPc r1 to r2 nPs r1 via 197 with both Pu - we have nPu not Pu
console.log('197 need Pu', hop(',r_2 \\Pu,r_1 \\Pu,r_2 \\nPc r_1,', ',r_2 \\Pu,r_1 \\Pu,r_2 \\nPs r_1,'));

// Via Cpo unfold + 199 for drop? 

// opposition with created Pc: Pc-sym r1 Pne somehow
console.log('get r2 Pc r1?', hop(',r_1 \\Pne r_2,r_1 \\Pc r_10,', ',r_1 \\Pne r_2,r_2 \\Pc r_10,'));

// Drop both at once?
console.log('drop both', hop(L, R));

// 194 add nPs for r2 nPc r1, then drop nPc leaving nPs, then drop nPs
console.log('194 add', hop(',r_2 \\nPc r_1,', ',r_2 \\nPc r_1,r_2 \\nPs r_1,'));
console.log('then drop nPc', hop(',r_2 \\nPc r_1,r_2 \\nPs r_1,', ',r_2 \\nPs r_1,'));
console.log('194 replace', hop(',r_2 \\nPc r_1,', ',r_2 \\nPs r_1,'));

// Look at 194 statement again - left nPc, right ~, nPs — so REPLACE nPc with nPs (and ~)
console.log('194 exact replace in context', hop(
  ',\\In \\Ps r_1,r_2 \\nPc r_1,r_2 \\Pc r_20,',
  ',\\In \\Ps r_1,r_2 \\nPs r_1,r_2 \\Pc r_20,',
));
console.log('194 replace full one', hop(
  L,
  L.replace('r_2 \\nPc r_1', 'r_2 \\nPs r_1'),
));
