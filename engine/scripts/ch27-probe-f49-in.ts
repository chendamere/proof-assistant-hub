import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const after1 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

t('In left past iOn', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('iOn past In', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('Is past iOn|In|Is10 to after Is10', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),IsCpo(i;r),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Bare Is|iOn|In → In|Is|iOn or iOn|In|Is
t('bare Is|iOn|In → iOn|In|Is',
  ',IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),',
  ',i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
t('bare Is|iOn|In → In|Is with iOn after',
  ',IsCpo(i;r),i \\On,\\In \\Pn i,',
  ',\\In \\Pn i,IsCpo(i;r),i \\On,');
t('bare Is|In',
  ',IsCpo(i;r),\\In \\Pn i,',
  ',\\In \\Pn i,IsCpo(i;r),');

// rcpo-12: Is past i On
t('rcpo-12 then In', 
  ',IsCpo(i;r),i \\On,\\In \\Pn i,',
  ',i \\On,IsCpo(i;r),\\In \\Pn i,');
t('then Is|In',
  ',i \\On,IsCpo(i;r),\\In \\Pn i,',
  ',i \\On,\\In \\Pn i,IsCpo(i;r),');

// From after1 apply bare pattern locally  
t('local Is|iOn|In leap from after1', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Soft-52 still broken. Try hard drop Rcpo via rcpo-24 with i Pu.
// soft add i Pu: isolate Is(i) at end
t('Is(i) to abs end from after1', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),');

// nsiin on after1: have iOn|In already contiguous!
t('nsiin from after1 In Pn→Ps? we need stay Pn for 49', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Ps i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Read rcpo-11,12
import { theorems } from '../../src/data/theorems';
for (const id of ['recursive-function-rcpo-11-spoirin','recursive-function-rcpo-12-spoirin','recursive-function-rcpo-10-spoirinu']) {
  const th = theorems.find((x: any) => x.id === id);
  console.log(id, th?.leftSide, '→', th?.rightSide);
}
