import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// stuck: In|nPu|nPcr|Is(i;r)|iOn|Pc|Is(r1)|Is|Rcpo
const stuck = `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`;

t(
  'add Pu',
  stuck,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`
);

// Bubble Is(i;r) to before Pu
t(
  'Is(i;r)↔iOn then toward Pu',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r) past Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r) past Pc|Is(r1)|Is to before Pu',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r) past Rcpo with Pu before Rcpo: ...|Is(i;r)|Pu|Rcpo → ...|Pu|Rcpo|Is(i;r) or ...|Pu|Is(i;r)|Rcpo',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,IsCpo(i;r),Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r) past Rcpo: Is(i;r)|Pu|Rcpo → Pu|Rcpo|Is(i;r)',
  `,IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`,
  `,r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r),Cpo(r_10),`
);
t(
  'Is(i;r)|Rcpo with Pu left: Pu|Is(i;r)|Rcpo → Pu|Rcpo|Is(i;r)',
  `,r_10 \\Pu,IsCpo(i;r),Rcpo(i;r_10),Cpo(r_10),`,
  `,r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r),Cpo(r_10),`
);
t(
  'thm-Rcpo-null: drop Rcpo with Pu|Rcpo at end-ish',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
t(
  'thm-Rcpo-null needs bare Pu|Rcpo at very end before Cpo?',
  `,r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
t(
  'thm-Rcpo-null Pu|Rcpo|Cpo only',
  `,r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`,
  `,r_10 \\Pu,Cpo(r_10),`
);

// Without 63: from In|nPu|iOn|nPcr|Is(i;r)|Pc after parking — move Is(i;r) past Pc then nPcr stays, bring Is(i;r) left past nPcr via leapfrog from right
t(
  'Is(i;r) past Pc with In|nPu|iOn|nPcr left',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r) left past nPcr from right: In|nPu|iOn|nPcr|Pc|Is(i;r)|... → target insert before iOn',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
t(
  'Is(i;r)↔Pc adjacent In|nPu|nPcr|iOn|Is(i;r)|Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);

// Reorder from after17 BEFORE moving In left — while nPcr at front
// after17: nPcr|nPu|Is(i;r)|In|iOn|Pc|Is(r1)|Is|Rcpo
// Want: In|nPu|Is(i;r)|iOn|nPcr|Pc|Is(r1)|Is|Rcpo
t(
  'after17 nPcr past all to before Pc — blocked. Try nPu past Is(i;r)?',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'In left past Is(i;r)|nPu|nPcr? In past Is(i;r) leftward',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`
);
t(
  'In leapfrog left past nPcr|nPu|Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`
);
t(
  'iOn past Pc then nPcr...',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,r_1 \\Pc r_10,i \\On,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
