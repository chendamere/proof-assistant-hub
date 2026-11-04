import { just, hypFor, fingerprint as fp, checkPath, stepsFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const cur =
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),';

// Confirm nPc|Is|In without Cpo
t('nPc|Is|In',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('nPc|Is|In|Cpo',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),');

// Park Cpo|rOn|iOn past Pc|Is10
t('Cpo|rOn past iOn|Pc|Is10',
  cur,
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('Cpo|rOn past iOn',
  cur,
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,Cpo(r),r \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('Cpo|rOn past iOn|Pc',
  cur,
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,Cpo(r),r \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

// After parking Cpo past Is10: Is|In contiguous, then Is past In
t('after park Cpo past Is10: Is past In',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

// Move nPc past Is
t('nPc past Is',
  cur,
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,\\In \\Pn i,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('nPc past Is|In',
  cur,
  ',i \\nPu,IsCpo(i;r),\\In \\Pn i,r_10 \\nPc r,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

// 131: park Is past Rcpo|r1On, then try r-12 / drop
t('131 Is past Rcpo|r1On then r1On past Rcpo bare-ish',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,',
  ',Rcpo(r_1;r),r_1 \\On,IsCpo(r_1;r),Cpo(r),r \\On,');
t('then need drop Is further and r1On past Rcpo',
  ',Rcpo(r_1;r),r_1 \\On,IsCpo(r_1;r),Cpo(r),r \\On,',
  ',r_1 \\On,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),r \\On,');

// Use rcpo rules for j On with Rcpo - line 5632 is nPs. Look for i On with Rcpo swap without Is
t('r1On|Rcpo with Is via rcpo-54 reverse style',
  ',IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,');
t('On past Rcpo with Is nPs helper from 5632',
  ',IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,');
t('On past Rcpo with nPs — reverse to get On left of Rcpo for fold',
  ',IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),');
