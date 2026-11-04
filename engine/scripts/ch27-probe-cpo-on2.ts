import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Os|Cpo|On',
  ',r_1 \\Os,Cpo(r_10),r_10 \\On,',
  ',r_1 \\Os,r_10 \\On,Cpo(r_10),'
);
t(
  'Pu|Os|Cpo|On|Tm|Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),r_10 \\On,&Tm(r_10),Rcpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Os,r_10 \\On,Cpo(r_10),&Tm(r_10),Rcpo(r_1;r),'
);
t(
  'Cpo past Tm',
  ',Cpo(r_10),&Tm(r_10),',
  ',&Tm(r_10),Cpo(r_10),'
);
t(
  'full context from ak fail',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,r_1 \\Os,Cpo(r_10),r_10 \\On,&Tm(r_10),Rcpo(r_1;r),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,r_1 \\Os,r_10 \\On,Cpo(r_10),&Tm(r_10),Rcpo(r_1;r),'
);
// Move On past Tm via Tm past Rcpo first then On past Rcpo, leaving Cpo|Tm|Rcpo or Cpo|Rcpo
t(
  'from Pu|Os|Cpo|On|Tm|Rcpo: Tm past Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),r_10 \\On,&Tm(r_10),Rcpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),&Tm(r_10),'
);
t(
  'then On past Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),&Tm(r_10),',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,&Tm(r_10),'
);
t(
  'then Cpo past Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,&Tm(r_10),',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,&Tm(r_10),'
);
t(
  'then Pu past Os past to Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_1 \\Os,r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'Pu past Os',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_1 \\Os,r_10 \\Pu,Rcpo(r_1;r),' // wait that's Os past Pu
);
t(
  'Pu|Os|Rcpo → Os|Pu|Rcpo',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_1 \\Os,r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'Pu|Os|Rcpo → Pu|Rcpo|Os via Rcpo past Os — blocked by Pu',
  ',r_10 \\Pu,r_1 \\Os,Rcpo(r_1;r),',
  ',r_10 \\Pu,Rcpo(r_1;r),r_1 \\Os,'
);
