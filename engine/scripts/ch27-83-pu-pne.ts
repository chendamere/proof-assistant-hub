import { just, fingerprint as fp } from './ch27-lab';

function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

console.log(
  'Is+Rcpo soft to Pus',
  hop(
    fp(',IsCpo(i_2;r_20),Rcpo(i_2;r_20),'),
    fp(',i_2 \\Pu,r_20 \\Pu,')
  )
);
console.log(
  'Is+Rcpo soft keep Ps',
  hop(
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),Rcpo(i_2;r_20),'),
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,i_2 \\Pu,r_20 \\Pu,')
  )
);

// Pu along Ps
console.log(
  'r20 Pu + r2 Ps r20 -> r2 Pu',
  hop(
    fp(',r_2 \\Ps r_20,r_20 \\Pu,'),
    fp(',r_2 \\Ps r_20,r_2 \\Pu,')
  )
);
console.log(
  'add r2 Pu keeping r20',
  hop(
    fp(',r_2 \\Ps r_20,r_20 \\Pu,'),
    fp(',r_2 \\Ps r_20,r_20 \\Pu,r_2 \\Pu,')
  )
);
console.log(
  'i2 Pu + i1 Ps i2 -> i1 Pu',
  hop(
    fp(',i_1 \\Ps i_2,i_2 \\Pu,'),
    fp(',i_1 \\Ps i_2,i_1 \\Pu,')
  )
);
console.log(
  'add i1 Pu',
  hop(
    fp(',i_1 \\Ps i_2,i_2 \\Pu,'),
    fp(',i_1 \\Ps i_2,i_2 \\Pu,i_1 \\Pu,')
  )
);

// With outer Pus, add Pne (from rcpo-62 induction)
console.log(
  'outer Pus add Pne',
  hop(
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_1 \\Pu,r_2 \\Pu,'),
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_1 \\Pu,r_2 \\Pu,r_2 \\Pne i_1,')
  )
);
console.log(
  'with i0 Pu r0 Pu (wrong)',
  hop(
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_2 \\Pu,r_20 \\Pu,'),
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_2 \\Pu,r_20 \\Pu,r_2 \\Pne i_1,')
  )
);

// Full soft62 with Pus from induction premise path
console.log(
  'inductive add with both Pus pairs',
  hop(
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_1 \\Pu,r_2 \\Pu,i_2 \\Pu,r_20 \\Pu,'),
    fp(',i_1 \\Ps i_2,r_2 \\Ps r_20,IsCpo(i_2;r_20),i_1 \\Pu,r_2 \\Pu,i_2 \\Pu,r_20 \\Pu,r_2 \\Pne i_1,')
  )
);

// Get i1 Pu from IsCpo(i1;r10)+Rcpo soft, r2 Pu somehow
console.log(
  'Is(i1)+Rcpo soft',
  hop(
    fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'),
    fp(',i_1 \\Pu,r_10 \\Pu,')
  )
);

// r1 Pu from r1 Ps r10 + r10 Pu?
console.log(
  'r1 Pu from Ps',
  hop(
    fp(',r_1 \\Ps r_10,r_10 \\Pu,'),
    fp(',r_1 \\Ps r_10,r_1 \\Pu,')
  )
);
console.log(
  'add r1 Pu',
  hop(
    fp(',r_1 \\Ps r_10,r_10 \\Pu,'),
    fp(',r_1 \\Ps r_10,r_10 \\Pu,r_1 \\Pu,')
  )
);

// Target r1 Pne r2 with r1 Pu, r2 Pu
console.log(
  'r1 Pne r2 from Pus + ?',
  hop(
    fp(',r_1 \\Pu,r_2 \\Pu,'),
    fp(',r_1 \\Pu,r_2 \\Pu,r_1 \\Pne r_2,')
  )
);
console.log(
  'with Ps r',
  hop(
    fp(',r_1 \\Ps r_10,r_2 \\Ps r_20,r_1 \\Pu,r_2 \\Pu,'),
    fp(',r_1 \\Ps r_10,r_2 \\Ps r_20,r_1 \\Pu,r_2 \\Pu,r_1 \\Pne r_2,')
  )
);
