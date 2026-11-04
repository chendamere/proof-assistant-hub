import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const mid = 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On';
const S = ',r_1 \\Os,&Tm(r_10),';
const L = P + mid + S;

// Undup / add Pus at Is|Rcpo
t('undup Is|Rcpo → +iPu rPu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,');
t('undup mid after park',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t('undup Is|Rcpo → Is|r1Pu|Rcpo',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),'
);

// rcpo-26 style Is|Rcpo → ∼, r1Pu, rPu
t('rcpo26 Is|Rcpo → sim r1Pu rPu',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',\\sim,r_1 \\Pu,r \\Pu,'
);
t('rcpo26 mid',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + '\\sim,r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// With r Pu from soft-3, try copy-identical via Os to r1?
t('soft3 then Os copy?',
  ',r \\Pu,r_1 \\Os,',
  ',r \\Pu,r_1 \\Pu,r_1 \\Os,'
);
t('Os identical Pu',
  ',r_1 \\Os,r_10 \\Pu,',
  ',r_1 \\Os,r_1 \\Pu,r_10 \\Pu,'
);

// Park Cpo, soft3 r Pu, soft nPs, ??? 
t('soft3 mid Is|Cpo',
  P + mid + S,
  P + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// After soft3: have r Pu. Can we Pc→ something?
// We have r1 Pc r10 and r10 Pu. Add r1 nPc? 
t('with rPu: soft nPs + ?',
  ',r_1 \\nPs r,r \\Pu,',
  ',r_1 \\Ps r,r \\Pu,'
);
t('nPs|rPu → r1 Pu keep nPs',
  ',r_1 \\nPs r,r \\Pu,',
  ',r_1 \\nPs r,r_1 \\Pu,'
);
t('nPs|rPu → r1 Pu drop nPs',
  ',r_1 \\nPs r,r \\Pu,',
  ',r_1 \\Pu,'
);
t('nPs|rPu → r1 Pu rPu',
  ',r_1 \\nPs r,r \\Pu,',
  ',r_1 \\nPs r,r_1 \\Pu,r \\Pu,'
);

// connectivity with r1 Pc r and r Pu?
t('Pc r + r Pu → ?',
  ',r_1 \\Pc r,r \\Pu,',
  ',r_1 \\Ps r,r \\Pu,'
);

// Soft add r1 Pc r from Is?
t('soft r1 Pc r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pc r,');
t('soft r1 nPc r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPc r,');

// thm-R-i-result: when does mid work?
t('R-i Is alone mid with Os after?',
  ',IsCpo(r_1;r),r_1 \\Os,',
  ',IsCpo(r_1;r),r_1 \\Pu,r_1 \\Os,'
);
t('R-i Is|Tm',
  ',IsCpo(r_1;r),&Tm(r_10),',
  ',IsCpo(r_1;r),r_1 \\Pu,&Tm(r_10),'
);
t('R-i only Is and commas',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,'
);

// Try: drop everything via ∼ using rcpo-4 Is → ∼ Is, then?
t('rcpo4 Is → sim Is',
  ',IsCpo(r_1;r),',
  ',\\sim,IsCpo(r_1;r),'
);
t('rcpo4 mid',
  P + mid + S,
  P + '\\sim,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// literal ∼ steps for rcpo-52
t('52 drop with sim in R',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',\\sim,IsCpo(r_1;r),'
);
t('52 restore',
  ',\\sim,IsCpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
t('52 drop mid after park',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + '\\sim,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t('52 restore mid',
  P + '\\sim,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);

console.log('L', fp(L));
console.log('R', fp(stepsFor(81, 'then', 1)[132]!));
