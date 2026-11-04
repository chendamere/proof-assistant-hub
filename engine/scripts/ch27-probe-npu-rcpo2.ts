import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('bare nPu past Rcpo', ',i \\nPu,Rcpo(i;r_10),', ',Rcpo(i;r_10),i \\nPu,');
t(
  '+rPu after',
  ',i \\nPu,Rcpo(i;r_10),r \\Pu,',
  ',Rcpo(i;r_10),i \\nPu,r \\Pu,'
);
t(
  '+Is after rPu',
  ',i \\nPu,Rcpo(i;r_10),r \\Pu,IsCpo(i;r_10),',
  ',Rcpo(i;r_10),i \\nPu,r \\Pu,IsCpo(i;r_10),'
);
t(
  '+nPcr left',
  ',r_10 \\nPc r,i \\nPu,Rcpo(i;r_10),r \\Pu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,Rcpo(i;r_10),i \\nPu,r \\Pu,IsCpo(i;r_10),'
);
t(
  'Is past rPu then nPu past Rcpo: Rcpo|Is with nPu before',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),i \\nPu,IsCpo(i;r_10),Cpo(r_10),'
);
t(
  'Cpo past Is with nPu before Rcpo (not between)',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),'
);
t(
  'Cpo past Is Rcpo|nPu|Is|Cpo',
  ',Rcpo(i;r_10),i \\nPu,IsCpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),i \\nPu,Cpo(r_10),IsCpo(i;r_10),'
);
// Move rPu past Is first: Rcpo|Is|rPu|Cpo, then try Cpo with nPu inserted
t(
  'Is past rPu',
  ',Rcpo(i;r_10),r \\Pu,IsCpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r \\Pu,Cpo(r_10),'
);
t(
  'then need nPu between: from nPu|Rcpo|Is|rPu|Cpo',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),r \\Pu,Cpo(r_10),',
  ',Rcpo(i;r_10),i \\nPu,IsCpo(i;r_10),r \\Pu,Cpo(r_10),'
);
