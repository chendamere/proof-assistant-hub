import { just, hypFor } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};

const trials: [string, string, string][] = [
  ['pc subst', ',r_1 \\Pc r_10,r_2 \\nPc r_10,', ',r_1 \\Pc r_10,r_2 \\nPc r_1,'],
  ['pc subst2', ',r_1 \\Pc r_10,r_2 \\nPc r_10,', ',r_1 \\Pc r_10,r_2 \\nPc r_10,r_2 \\nPc r_1,'],
  ['via nPs', ',r_1 \\Pc r_10,r_2 \\nPs r_10,', ',r_1 \\Pc r_10,r_2 \\nPs r_1,'],
  ['194 then subst', ',r_1 \\Pc r_10,r_2 \\nPc r_10,r_2 \\nPs r_10,', ',r_1 \\Pc r_10,r_2 \\nPc r_1,r_2 \\nPs r_10,'],
  ['pne subst', ',r_1 \\Pne r_2,r_2 \\nPc r_10,', ',r_1 \\Pne r_2,r_1 \\nPc r_10,'],
  ['both', ',r_1 \\Pc r_10,r_1 \\Pne r_2,r_2 \\nPc r_10,', ',r_1 \\Pc r_10,r_1 \\Pne r_2,r_2 \\nPc r_1,'],
  ['nPs bridge', ',r_1 \\nPs r_10,r_2 \\nPc r_10,', ',r_1 \\nPs r_10,r_2 \\nPc r_1,'],
];
for (const [lab, a, b] of trials) console.log(lab, hop(a, b));

// Looking at TeX path around 515 - maybe via r10 nPc r2 first?
console.log(
  'via r10 nPc',
  hop(
    ',r_1 \\Pc r_10,r_10 \\nPc r_2,r_2 \\nPc r_10,',
    ',r_1 \\Pc r_10,r_10 \\nPc r_2,r_2 \\nPc r_1,',
  ),
);

// connectivity identity: i Pc j, j nPc k => i nPc k?
console.log(
  'chain',
  hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_1 \\nPc r_2,'),
);
console.log(
  'chain keep',
  hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_10 \\nPc r_2,r_1 \\nPc r_2,'),
);
