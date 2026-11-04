import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, a, b, hyp);
  console.log(n, j ?? 'null');
}

for (const pu of ['r_1 \\Pu', 'r \\Pu', 'r_10 \\Pu', 'i \\Pu']) {
  t(
    `add ${pu}`,
    ',IsCpo(r_1;r),Rcpo(r_1;r),',
    `,IsCpo(r_1;r),${pu},Rcpo(r_1;r),`
  );
  t(
    `drop ${pu}`,
    `,IsCpo(r_1;r),${pu},Rcpo(r_1;r),`,
    ',IsCpo(r_1;r),Rcpo(r_1;r),'
  );
}

// Full L context: bubble r10 Pu from Is(i;r10) to near Is(r1)|Rcpo(r1)
t(
  'move r10Pu between Is(r1) and Rcpo(r1)',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),'
);

// After dup r10 Pu, try Pc→Ps with r10 Pu,r10 Pu (no r1 Pu)?
t(
  'Pc→Ps with dup r10 Pu',
  ',r_10 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,',
  ',r_10 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,'
);

// identical: can r10 Pu transfer to r1 Pu with Pc instead of Ps?
t(
  'transfer with Pc',
  ',r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Pc r_10,r_1 \\Pu,'
);

// Search library: rules that produce r1 Pu from our atoms
t(
  'from r1 On',
  ',r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\Pu,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'from r1 Os',
  ',r_1 \\Os,Rcpo(r_1;r),',
  ',r_1 \\Pu,r_1 \\Os,Rcpo(r_1;r),'
);
t(
  'from Is(r1) alone add Pu before Rcpo elsewhere',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,'
);

// Alternative to rcpo-25: drop Cpo(r) alone, r On alone, r1 On alone
t(
  'drop Cpo(r) alone',
  ',Cpo(r),r \\On,Rcpo(r_1;r),',
  ',r \\On,Rcpo(r_1;r),'
);
t(
  'drop r On alone',
  ',Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Cpo(r),Rcpo(r_1;r),'
);
t(
  'Cpo(r)|rOn absorb into Rcpo without r1On',
  ',Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),'
);
t(
  'drop r1 On alone with Rcpo',
  ',Rcpo(r_1;r),r_1 \\On,',
  ',Rcpo(r_1;r),'
);
t(
  'drop r1 On with Cpo10',
  ',Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r_10),r_10 \\On,'
);
