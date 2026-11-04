import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const cur =
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),';

t('full Is past In', cur,
  ',i \\nPu,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

t('strip right: nPu|nPc|Is|In|Cpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',i \\nPu,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),');

t('nPc|Is|In|Cpo',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),');

t('nPu|Is|In|Cpo',
  ',i \\nPu,IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',i \\nPu,\\In \\Pn i,IsCpo(i;r),Cpo(r),');

t('Is|In|Cpo only',
  ',IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',\\In \\Pn i,IsCpo(i;r),Cpo(r),');

// Soft-4 with In Pn specifically — maybe need In Ps?
t('Is|In Ps',
  ',IsCpo(i;r),\\In \\Ps i,Cpo(r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),');

// nsiin to Ps, swap, nsiin back?
t('nsiin to Ps with iOn after Cpo',
  ',IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,',
  ',IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,'); // noop
t('move iOn next to In then nsiin',
  ',IsCpo(i;r),\\In \\Pn i,i \\On,Cpo(r),',
  ',IsCpo(i;r),i \\On,\\In \\Ps i,Cpo(r),');
t('nsiin In|iOn',
  ',\\In \\Pn i,i \\On,',
  ',\\In \\Ps i,i \\On,');
t('nsiin reverse kept earlier',
  ',\\In \\Ps i,i \\On,',
  ',i \\On,\\In \\Pn i,');
