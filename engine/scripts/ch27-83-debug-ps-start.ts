import { just, fingerprint as fp } from './ch27-lab';

const tests: [string, string, string][] = [
  [
    'Ps past IsCpo(i1;r10) with IsCpo(i1;r20) present',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_1;r_20),',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),',
  ],
  [
    'Ps past IsCpo(i1;r10) full after job2',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),',
  ],
  [
    'rcpo-7 transfer: Ps, IsCpo(i1;r20) -> Ps, IsCpo(i2;r20)',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),',
    ',i_1 \\Ps i_2,IsCpo(i_2;r_20),',
  ],
  [
    'rcpo-7 with extras after job2 (no i2;r20 yet)',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_2;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(83, fp(a), fp(b)));
