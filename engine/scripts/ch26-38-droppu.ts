import { just, fingerprint } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}

const cur =
  ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pe r_2,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,';

console.log('drop Pe alone', hop(cur, cur.replace('r_1 \\Pe r_2,', '')));
console.log(
  'null39 Pe',
  hop(',r_1 \\Pe r_2,', ',')
);
console.log(
  '56 rev dup?',
  hop(',r_1 \\Pu,r_1 \\Pu,', ',r_1 \\Pu,')
);
console.log(
  'r2Pu -> r1Pu',
  hop(',r_1 \\Pu,r_2 \\Pu,', ',r_1 \\Pu,r_1 \\Pu,')
);
console.log(
  'r2Pu with Pne -> r1Pu',
  hop(',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pu,')
);
console.log(
  '193?',
  hop(',r_2 \\Pu,', ',r_1 \\Pu,')
);

// From before 62 — try TeX style: r2 Pu becomes r1 Pu
const before62 =
  ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_2 \\Pu,r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,';
// after adj they had r1 Pu next to r2 Pu
console.log(
  'replace r2Pu with r1Pu',
  hop(
    ',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,',
    ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,'
  )
);
console.log(
  'drop one r1Pu',
  hop(
    ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,',
    ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),r_1 \\nPc r_2,r_1 \\Pne r_2,'
  )
);

// Pe drop with Os?
console.log('Pe Os', hop(',r_1 \\Pe r_2,n_1 \\Os,', ',n_1 \\Os,'));
console.log('Pe with Pu', hop(',r_1 \\Pu,r_1 \\Pe r_2,', ',r_1 \\Pu,'));

// null-39 path from rest.log: final->R via null-39
console.log('null39 full?', hop(',n_1 \\Pe n_2,', ','));
console.log(
  '39 with context',
  hop(',Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,', ',Rc(n_1;n_2),n_1 \\Os,n_2 \\Os,')
);
