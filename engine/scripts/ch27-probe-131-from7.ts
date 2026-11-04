import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const head = ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),';
const S = ',r_1 \\Os,&Tm(r_10),';
const cur =
  head +
  'r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;

t('Pc past Is',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('Is past Pc',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('bare sim|Pc|Is → sim|Is|Pc',
  ',\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\sim,IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t('bare Pc|Is → Is|Pc', ',r_1 \\Pc r_10,IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pc r_10,');
t('bare Pc|Is|r1Pu → Is|Pc|r1Pu',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\Pu,'
);
t('leapfrog Pc|Is past nothing - Is past Pc with r1Pu',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,',
  ',IsCpo(r_1;r),r_1 \\Pu,r_1 \\Pc r_10,'
);

// From cur: move r10Pu right past Rcpo toward Pc
t('r10Pu past Rcpo',
  cur,
  head +
    'Rcpo(i;r_10),r_10 \\Pu,\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('r10Pu past Rcpo|sim',
  cur,
  head +
    'Rcpo(i;r_10),\\sim,r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('bare r10Pu|Rcpo → Rcpo|r10Pu', ',r_10 \\Pu,Rcpo(i;r_10),', ',Rcpo(i;r_10),r_10 \\Pu,');
t('bare r10Pu past Rcpo|sim|Pc',
  ',r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),\\sim,r_10 \\Pu,r_1 \\Pc r_10,'
);
t('bare r10Pu|Rcpo|sim|Pc → Rcpo|sim|r10Pu|Pc',
  ',r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),\\sim,r_10 \\Pu,r_1 \\Pc r_10,'
);
t('leapfrog r10Pu past Rcpo|sim',
  ',r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),\\sim,r_10 \\Pu,r_1 \\Pc r_10,'
);

// Park left IsCpo(i;r) so rcpo-4 can fire on Is(r1)
t('Is(i;r) past iOn right toward nPc?',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,',
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,'
);
t('park Is(i;r) after Is(i;r10)',
  cur,
  ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),\\sim,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);

// After getting r10Pu|Pc|Is|r1Pu contiguous for 196 from other side
t('196 r10Pu|Pc|r1Pu?',
  ',r_10 \\Pu,r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_10 \\Pu,r_1 \\Ps r_10,r_1 \\Pu,'
);
t('196 with Is between Pc and r1Pu',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,',
  ',r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_1 \\Pu,'
);
