import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);

// soft-3 add r Pu, park Is past Rcpo, bubble rPu|Rcpo to front, drop
t(
  '1 soft-3 add r Pu at Is(r1)',
  L,
  L.replace(
    'IsCpo(r_1;r),Cpo(r)',
    'IsCpo(r_1;r),r \\Pu,Cpo(r)'
  )
);

const L1 = fp(
  L.replace('IsCpo(r_1;r),Cpo(r)', 'IsCpo(r_1;r),r \\Pu,Cpo(r)')
);

// park Cpo past Rcpo (54)
t(
  '2 park Cpo past Rcpo',
  L1,
  L1.replace(
    'r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r)',
    'r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On'
  )
);

const L2 = fp(
  L1.replace(
    'r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r)',
    'r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On'
  )
);

// Now have Is|rPu|Rcpo. Drop with Is before failed. Park Is past Rcpo:
t(
  '3 Is past rPu|Rcpo',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),'
);
t(
  '3b Is past rPu then past Rcpo',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  '3c Is past rPu|Rcpo mega',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),'
);

// Move rPu|Rcpo to absolute front
t(
  '4 rPu|Rcpo to front',
  L2.replace('IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r)', 'r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r)'),
  // try from a state with rPu|Rcpo near front after parking left items right
  'x'
);

t(
  '4b drop at front of full after moving pair to front',
  ',r \\Pu,Rcpo(r_1;r),\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',r \\Pu,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);

// Can we leapfrog rPu|Rcpo mega to front from mid?
t(
  '5 mega rPu|Rcpo to front from mid L2-like',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',r \\Pu,Rcpo(r_1;r),\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);

// Soft-52 still doesn't work in checker - maybe need mid-path Rq with ~ as explicit token?
t(
  '6 soft-52 with sim token in formula',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',\\sim,IsCpo(r_1;r),'
);
t(
  '6b drop keeping sim out',
  ',IsCpo(r_1;r),Rcpo(r_1;r),\\sim,',
  ',IsCpo(r_1;r),\\sim,'
);
