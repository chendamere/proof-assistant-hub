import { just, hypFor } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};

const trials: [string, string, string][] = [
  // 197 rev with Pu
  ['197rev', ',r_1 \\Pu,r_10 \\Pu,r_1 \\nPc r_10,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\nPs r_10,'],
  // nPu dual guess
  ['nPu Pc->nPs', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,'],
  ['nPu Pc keep', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,r_1 \\nPs r_10,'],
  // via 194: need nPc first
  ['194 add nPs from nPc', ',r_1 \\nPc r_10,', ',r_1 \\nPc r_10,r_1 \\nPs r_10,'],
  ['194 nPc->nPs', ',r_1 \\nPc r_10,', ',r_1 \\nPs r_10,'],
  // via Od 199
  ['199', ',r_1 \\Od m,', ',r_1 \\Od m,m \\nPs r_10,'],
  // Cpo unfold?
  ['cpo1', ',Cpo(r_10),', ',r_10 \\Od m,Ins(m;r_10),m \\Os,'],
  // via 193 Pc from Ps then?
  ['193', ',r_1 \\Ps r_10,', ',r_1 \\Pc r_10,'],
  // identical: nPu nPs from something
  ['id?', ',r_1 \\nPu,', ',r_1 \\nPu,r_1 \\nPs r_10,'],
  // both nPu
  ['both nPu', ',r_1 \\nPu,r_10 \\nPu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\nPu,r_1 \\Pc r_10,r_1 \\nPs r_10,'],
  // convert nPu to Pu temporarily via 137? no Pne between r1 r10
  // via ~ 
  ['sim nPs', ',', ',\\sim,r_1 \\nPs r_10,'],
];

for (const [lab, a, b] of trials) console.log(lab, hop(a, b));

// Path: Cpo unfold -> Od -> 199 add nPs -> fold Cpo
{
  let cur = ',Cpo(r_10),r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,';
  const steps = [
    ['unfold', ',r_10 \\Od m,Ins(m;r_10),m \\Os,r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,'],
    // 199: Od => ~, m nPs j — but replaces Od with ~ and nPs?
    ['199', ',\\sim,m \\nPs r_1,Ins(m;r_10),m \\Os,r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,'],
  ];
  for (const [lab, n] of steps) {
    console.log('cpo path', lab, hop(cur, n));
  }
}

// Check: hyp might already contain nPs?
import { hypFor as h } from './ch26-lab';
console.log('hyp', h(38));
