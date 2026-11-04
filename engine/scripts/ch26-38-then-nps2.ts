import { just, fingerprint, hypFor, stepsFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}

// Path: create Ot from nothing?, add nPs, drop Ot
console.log('empty to Ot', hop(',', ',\\Ot r_1,'));
console.log('Ot from sim', hop(',\\sim,', ',\\Ot r_1,'));
console.log('drop Ot alone', hop(',\\Ot r_1,', ','));
console.log('drop Ot with nPs', hop(',\\Ot r_1,r_1 \\nPs r_10,', ',r_1 \\nPs r_10,'));
console.log('Ot nPs to sim nPs', hop(',\\Ot r_1,r_1 \\nPs r_10,', ',\\sim,r_1 \\nPs r_10,'));
console.log('sim drop', hop(',\\sim,r_1 \\nPs r_10,', ',r_1 \\nPs r_10,'));

// Alternative: nPc + Pu => nPc + nPs + Pu (like F_Cpo proof)
console.log(
  'add nPs keep nPc',
  hop(',r_1 \\nPc r_10,r_1 \\Pu,', ',r_1 \\nPc r_10,r_1 \\nPs r_10,r_1 \\Pu,')
);
console.log(
  'add nPs keep Pc with Pu',
  hop(',r_1 \\Pc r_10,r_10 \\Pu,', ',r_1 \\Pc r_10,r_1 \\nPs r_10,r_10 \\Pu,')
);
console.log(
  'add nPs keep Pc with nPu',
  hop(',r_1 \\Pc r_10,r_1 \\nPu,', ',r_1 \\Pc r_10,r_1 \\nPs r_10,r_1 \\nPu,')
);
console.log(
  'add nPs keep Pc both',
  hop(
    ',r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,',
    ',r_1 \\Pc r_10,r_1 \\nPs r_10,r_1 \\nPu,r_10 \\Pu,'
  )
);

// Convert Pc to nPs via ~ intermediate?
console.log('Pc to sim', hop(',r_1 \\Pc r_10,', ',\\sim,r_1 \\Pc r_10,'));
console.log('199 style Od', hop(',r_1 \\Od m,', ',\\sim,m \\nPs r_10,'));

// Maybe: get positive Pu on r1 temporarily via null-56 from somewhere
console.log(
  'nPu + something',
  hop(',r_1 \\nPu,r_10 \\Pu,r_1 \\Pne r_2,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pne r_2,')
);

// Use 137 reverse? r1 Pu from r10? 
console.log('137 r10Pu with Pne?', hop(',r_1 \\Pne r_2,r_10 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,'));

// Check: create r1 Pu from r10 Pu via Pc substitution
console.log(
  'Pu along Pc',
  hop(',r_1 \\Pc r_10,r_10 \\Pu,', ',r_1 \\Pc r_10,r_1 \\Pu,')
);
console.log(
  'Pu along Pc keep both',
  hop(',r_1 \\Pc r_10,r_10 \\Pu,', ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,')
);
console.log(
  'Pu along Ps',
  hop(',r_1 \\Ps r_10,r_10 \\Pu,', ',r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,')
);
