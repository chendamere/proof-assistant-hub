import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu|Rcpo|Is|Cpo',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),'
);
t(
  '+rPu after Cpo',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r \\Pu,',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r \\Pu,'
);
t(
  '+rPu between Is and Cpo was previous fail case',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r \\Pu,r_1 \\Pc r_10,',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r \\Pu,r_1 \\Pc r_10,'
);
t(
  '+nPcr left',
  ',r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r \\Pu,',
  ',r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r \\Pu,'
);
t(
  '+iOn+nPcr+i nPc',
  ',i \\nPc r,i \\On,r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r \\Pu,',
  ',i \\nPc r,i \\On,r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r \\Pu,'
);
t(
  'full fail context',
  ',\\In \\Psi,i \\nPc r,i \\On,r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r \\Pu,r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPc r,i \\On,r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r \\Pu,r_1 \\Pc r_10,'
);
// Without rPu after — move rPu past Pc first
t(
  'Is|Cpo|Pc no rPu',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r_1 \\Pc r_10,',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r_1 \\Pc r_10,'
);
