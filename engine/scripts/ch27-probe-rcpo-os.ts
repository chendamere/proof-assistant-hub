import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Rcpo(r1) past Os', ',Rcpo(r_1;r),r_1 \\Os,', ',r_1 \\Os,Rcpo(r_1;r),');
t('Os past Rcpo(r1)', ',Rcpo(r_1;r),r_1 \\Os,', ',r_1 \\Os,Rcpo(r_1;r),'); // same swap
t(
  'Pu|Rcpo past Os',
  ',r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),'
);
t(
  'then Pu|Os|Rcpo — drop? Rcpo not contig Pu',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Os,'
);
t(
  'Os past Pu left from Pu|Os|Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_1 \\Os,r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'then Os|Pu|Rcpo drop',
  ',r_1 \\Os,r_10 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Os,r_10 \\Pu,'
);
t(
  'full: Cpo|Pu|Rcpo|Os → Rcpo past Os',
  ',Cpo(r_10),r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,',
  ',Cpo(r_10),r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),'
);
