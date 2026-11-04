import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const afterPark =
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),';

t('soft drop nPc with Is(r1) at end',
  afterPark,
  ',i \\nPu,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

t('soft drop nPc bare Is(r1)',
  ',IsCpo(r_1;r),r_10 \\nPc r,',
  ',IsCpo(r_1;r),');
t('soft drop nPc Is(r1)|nPc',
  ',r_10 \\nPc r,IsCpo(r_1;r),',
  ',IsCpo(r_1;r),');
t('soft add nPc back',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_10 \\nPc r,');

// Move Is(r1) left next to nPc, soft drop, Is past In, soft restore nPc
t('Is(r1) left from end past Tm Os Rcpos to after nPc',
  afterPark,
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('Is(r1) leap to after nPc',
  afterPark,
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Mega: Is(i) past In by first moving nPc to end
t('nPc to abs end',
  afterPark,
  ',i \\nPu,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),r_10 \\nPc r,');

t('nPc past everything leapfrog',
  afterPark,
  ',i \\nPu,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),r_10 \\nPc r,');

// Connectivity: nPc past Is via rules
t('nPc past Is connectivity',
  ',r_10 \\nPc r,IsCpo(i;r),',
  ',IsCpo(i;r),r_10 \\nPc r,');
t('nPc past In',
  ',r_10 \\nPc r,\\In \\Pn i,',
  ',\\In \\Pn i,r_10 \\nPc r,');

// 131 ifold
import './ch27-probe-131-ifold'; // no - run separately
