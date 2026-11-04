import { just, fingerprint as fp } from './ch27-lab';

const tests: [string, string, string][] = [
  [
    'nPc past IsCpo(i2)',
    ',i_1 \\nPc r_20,IsCpo(i_2;r_10),',
    ',IsCpo(i_2;r_10),i_1 \\nPc r_20,',
  ],
  [
    'nPc past IsCpo(i1;r10) SAME i',
    ',i_1 \\nPc r_20,IsCpo(i_1;r_10),',
    ',IsCpo(i_1;r_10),i_1 \\nPc r_20,',
  ],
  [
    'nPc past IsCpo(j1)',
    ',i_1 \\nPc r_20,IsCpo(j_1;r_10),',
    ',IsCpo(j_1;r_10),i_1 \\nPc r_20,',
  ],
  [
    'Ps past IsCpo(i1;r10)',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_10),',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,',
  ],
  [
    'Ps past unfolded i1 nPc+Pu',
    ',i_1 \\Ps i_2,i_1 \\nPc r_10,r_10 \\Pu,',
    ',i_1 \\nPc r_10,i_1 \\Ps i_2,r_10 \\Pu,',
  ],
  [
    'Ps past IsCpo(i1;r20) WITHOUT extra i1 nPc r10',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,',
  ],
  [
    'Ps past IsCpo(i1;r20) WITH IsCpo(i1;r10) folded',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_10),IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,',
  ],
  [
    'fold then Ps-Is: after fold i1 r10',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(i_2;r_10),',
    ',IsCpo(i_1;r_10),IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,IsCpo(i_2;r_10),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(83, fp(a), fp(b)));
