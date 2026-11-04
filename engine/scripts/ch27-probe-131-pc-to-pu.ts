import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const head = ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),';
const S = ',r_1 \\Os,&Tm(r_10),';
const cur =
  head +
  'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;

// Exact step 6 that failed
t('6 exact',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,r_1 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);

// Fragment with same right side of Pc
t('frag from sim',
  ',\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\sim,r_1 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,r_1 \\Os,&Tm(r_10),'
);
t('frag with left Is(i) only',
  ',IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),',
  ',IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,r_1 \\Pu,IsCpo(r_1;r),Cpo(r),'
);
t('frag no other IsCpo',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,r_1 \\Pu,IsCpo(r_1;r),Cpo(r),'
);

// Bring Pc to r1Pu instead
t('Pc past sim',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('Pc past sim|Is',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('bare Pc past sim', ',r_1 \\Pc r_10,\\sim,', ',\\sim,r_1 \\Pc r_10,');
t('bare Pc|sim|Is → sim|Is|Pc', ',r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),', ',\\sim,IsCpo(r_1;r),r_1 \\Pc r_10,');
t('bare Pc|sim|Is → sim|Pc|Is', ',r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),', ',\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),');

// Move r10Pu right toward Pc/r1Pu
t('r10Pu past Rcpo(i)',
  cur,
  head +
    'Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('r10Pu past Rcpo|Pc',
  cur,
  head +
    'Rcpo(i;r_10),r_1 \\Pc r_10,r_10 \\Pu,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);

// Drop rPu via reverse soft3 / park further then Is|r1Pu with nothing weird
t('drop rPu via soft3 rev at Cpo?',
  ',Cpo(r),r \\On,r \\Pu,',
  ',Cpo(r),r \\On,'
);
t('drop rPu after moving next to Is via soft3?',
  ',IsCpo(r_1;r),r \\Pu,',
  ',IsCpo(r_1;r),'
);

// After 52 restore first then undup? Or undup only r1 side
// Try move Cpo past r1Pu so Is|r1Pu at end-ish of local cluster with only Ons after? 
t('Cpo past r1Pu left? Is|Cpo|r1Pu',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),',
  ',IsCpo(r_1;r),Cpo(r),r_1 \\Pu,'
);

// Leapfrog Is past r1Pu as unit with sim using rcpo-4 block?
t('leapfrog sim|Is past r1Pu',
  ',\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),',
  ',r_1 \\Pu,\\sim,IsCpo(r_1;r),Cpo(r),'
);
