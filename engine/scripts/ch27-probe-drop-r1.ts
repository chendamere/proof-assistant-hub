import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Pu|Rcpo bare', ',r_10 \\Pu,Rcpo(r_1;r),', ',r_10 \\Pu,');
t('Pu|Rcpo|Cpo', ',r_10 \\Pu,Rcpo(r_1;r),Cpo(r_10),', ',r_10 \\Pu,Cpo(r_10),');
t('Pu|Rcpo|Os', ',r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,', ',r_10 \\Pu,r_1 \\Os,');
t(
  'Is(r1)|Pu|Rcpo|Cpo',
  ',IsCpo(r_1;r),r_10 \\Pu,Rcpo(r_1;r),Cpo(r_10),',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),'
);
t(
  'Pu|Rcpo|Cpo move Cpo right first past Os',
  ',r_10 \\Pu,Rcpo(r_1;r),Cpo(r_10),r_1 \\Os,',
  ',r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,Cpo(r_10),'
);
t(
  'then drop',
  ',r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,Cpo(r_10),',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),'
);
// Move Cpo past Os, On, Tm then drop
t('Cpo past Os', ',Cpo(r_10),r_1 \\Os,', ',r_1 \\Os,Cpo(r_10),');
