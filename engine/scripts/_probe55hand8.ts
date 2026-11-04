import { just, hypFor, fingerprint } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);

const tests: Array<[string, string, string]> = [
  [
    'B full',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'B without 2nd Cpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ],
  [
    'B without iOn+2nd',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'no InPs B',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'E swap',
    ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  // From A go to B, then if B works continue to G goal
  [
    'from B to nPu front via InPs',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  // After that need: i nPu, Cs, Rs, InPs, i On, IsCpo, Cu, Ru, Rcpo
  // So from i nPu, InPs, IsCpo, Cs, Rs, i On, Cu, Ru, Rcpo:
  [
    'IsCpo past Cs',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'IsCpo past iOn',
    ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'InPs past Cs',
    ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
];

for (const [lab, a, b] of tests) {
  console.log(lab, '=>', just(THM, a, b, hyp) ?? 'FAIL');
}
