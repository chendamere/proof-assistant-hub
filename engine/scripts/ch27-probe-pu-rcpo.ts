import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}

t('min Pu↔Rcpo', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t(
  'Pu↔Rcpo Pc after',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'Pu↔Rcpo Is(r1) after',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,IsCpo(r_1;r),'
);
t(
  'Pu↔Rcpo Cpo after',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,Cpo(r),'
);
t(
  'Pu↔Rcpo nothing special after Rcpo alone end',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'Pc|Pu↔Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'Pu↔Rcpo then Pc left of Is',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
// Path: park Rcpo past Is(r1) then Pu past Is(r1) then reunite
t(
  'Rcpo past Is(r1)',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_10 \\Pu,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Pu past Is(r1)',
  ',r_10 \\Pu,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(r_1;r),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Pu past Is(r1) when Rcpo after Is',
  ',r_10 \\Pu,IsCpo(r_1;r),Cpo(r),Rcpo(i;r_10),',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r),Rcpo(i;r_10),'
);

// 63-style: drop Rcpo with i Pu, add r10 Pu, re-add Rcpo after Pu position
t(
  'null drop iPu|Rcpo(i;r10)',
  ',i \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);
t(
  'null drop Is|iPu|Rcpo',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,'
);
t(
  'null drop iPu|Is|Rcpo',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);
t(
  're-add Rcpo after Is before Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add Rcpo via reverse null iPu|Is|r10Pu',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add Rcpo iPu contig before',
  ',IsCpo(i;r_10),i \\Pu,r_10 \\Pu,',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),r_10 \\Pu,'
);

// How to get i Pu from i nPu + IsCpo(i;r) + Rcpo?
t(
  'rcpo-25 style expand with i nPu?',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),'
);
