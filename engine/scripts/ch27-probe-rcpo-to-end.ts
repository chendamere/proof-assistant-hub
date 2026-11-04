import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('Rcpo↔Cpo', ',Rcpo(i;r_10),Cpo(r_10),', ',Cpo(r_10),Rcpo(i;r_10),');
t('Rcpo↔On', ',Rcpo(i;r_10),r_10 \\On,', ',r_10 \\On,Rcpo(i;r_10),');
t('Cpo↔On', ',Cpo(r_10),r_10 \\On,', ',r_10 \\On,Cpo(r_10),');
t(
  'Pu|Rcpo past Cpo',
  ',r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(i;r_10),'
);
t(
  'Is|Pu|Rcpo past Cpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),Rcpo(i;r_10),'
);
// Drop when Rcpo last
t(
  'drop with Rcpo last after moving',
  ',IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'drop Pu|Rcpo last only two at end',
  ',Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),r_10 \\Pu,'
);

// Unfold Is(i;r) to move past nPcr?
// Check fold/unfold rules used before
t(
  'unfold Is(i;r)?',
  ',IsCpo(i;r),',
  ',IsCpo(i;r_1),IsCpo(r_1;r),' // guess
);

// Another angle: tgt has nPcr between iOn and Pc. 
// What if L→R for fail 132 is NOT requiring exact tgt via mid-path from 132,
// but we need to match steps[133] exactly.

// Try nPcr past Is(i;r) when In is NOT left — only nPu left
t(
  'nPcr past Is(i;r) with only nPu left',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,'
);
t(
  'nPcr past Is(i;r) with only In left',
  ',\\In \\Ps i,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,',
  ',\\In \\Ps i,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,'
);
t(
  'nPcr past Is(i;r) empty left',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,',
  ',IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,'
);
t(
  'nPcr past Is(i;r)|iOn empty left',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past nPcr empty left',
  ',IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,'
);
