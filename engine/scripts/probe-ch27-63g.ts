import { just, fingerprint } from './ch27-lab';

const pairs: [string, string][] = [
  [',IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),', ',IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,'],
  [',i_0 \\Pu,IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),', ',i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,'],
  [
    ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),',
    ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,',
  ],
  [',IsCpo(i;r),m \\Ps n,Rcpo(i;r),', ',IsCpo(i;r),Rcpo(i;r),m \\Ps n,'],
  [',IsCpo(i_0;r_0),m \\Ps n,Rcpo(i_0;r_0),', ',IsCpo(i_0;r_0),Rcpo(i_0;r_0),m \\Ps n,'],
];
for (const [a, b] of pairs) {
  console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(a));
}
