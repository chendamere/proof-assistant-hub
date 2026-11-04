import { just, fingerprint as fp } from './ch27-lab';

console.log(
  'IsCpo <-> own nPc',
  just(
    83,
    fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,'),
    fp(',i_1 \\nPc r_20,IsCpo(i_1;r_20),')
  )
);
console.log(
  'Ps past IsCpo(i1;r20) alone',
  just(83, fp(',i_1 \\Ps i_2,IsCpo(i_1;r_20),'), fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,'))
);
console.log(
  'Ps past IsCpo with extra i1 nPc r10',
  just(
    83,
    fp(',i_1 \\nPc r_10,r_10 \\Pu,i_1 \\Ps i_2,IsCpo(i_1;r_20),'),
    fp(',i_1 \\nPc r_10,r_10 \\Pu,IsCpo(i_1;r_20),i_1 \\Ps i_2,')
  )
);
console.log(
  'with IsCpo(i2;r10) unfolded nearby',
  just(
    83,
    fp(',i_2 \\nPc r_10,r_10 \\Pu,j_1 \\Ps j_2,i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,'),
    fp(',i_2 \\nPc r_10,r_10 \\Pu,j_1 \\Ps j_2,IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,')
  )
);
