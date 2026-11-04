import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const swapL = (left: string) => {
  t(
    `left:${left}`,
    `,${left}Rcpo(r_1;r),r_1 \\On,`,
    `,${left}r_1 \\On,Rcpo(r_1;r),`
  );
};
t('bare', ',Rcpo(r_1;r),r_1 \\On,', ',r_1 \\On,Rcpo(r_1;r),');
swapL('Cpo(r),');
swapL('r \\On,');
swapL('Cpo(r),r \\On,');
swapL('IsCpo(r_1;r),');
swapL('Cpo(r_10),');
swapL('r_10 \\On,');
swapL('r_10 \\Pu,');
swapL('r_1 \\Pc r_10,');
swapL('IsCpo(r_1;r),Cpo(r),');
swapL('IsCpo(r_1;r),Cpo(r),r \\On,');

// Park rOn right past Rcpo first (so left of Rcpo is Cpo), then r1On left, then rOn left past r1On?
t(
  'rOn past Rcpo',
  ',Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Cpo(r),Rcpo(r_1;r),r \\On,'
);
t(
  'rOn past Rcpo with r1On after',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),Rcpo(r_1;r),r \\On,r_1 \\On,'
);
t(
  'then r1On left past rOn past Rcpo: Cpo|Rcpo|r1On|rOn',
  ',Cpo(r),Rcpo(r_1;r),r \\On,r_1 \\On,',
  ',Cpo(r),Rcpo(r_1;r),r_1 \\On,r \\On,'
);
t(
  'r1On past Rcpo when left is Cpo',
  ',Cpo(r),Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r_1 \\On,Rcpo(r_1;r),'
);
t(
  'rOn left past r1On: Cpo|rOn|r1On|Rcpo',
  ',Cpo(r),r_1 \\On,Rcpo(r_1;r),r \\On,',
  // hmm need different assembly
  ',Cpo(r),r_1 \\On,r \\On,Rcpo(r_1;r),'
);

// Assembly path:
// Cpo|rOn|Rcpo|r1On → Cpo|Rcpo|rOn|r1On → Cpo|Rcpo|r1On|rOn → Cpo|r1On|Rcpo|rOn → Cpo|r1On|rOn|Rcpo → Cpo|rOn|r1On|Rcpo
t(
  'stepA rOn past Rcpo',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),Rcpo(r_1;r),r \\On,r_1 \\On,'
);
t(
  'stepB r1On past rOn',
  ',Cpo(r),Rcpo(r_1;r),r \\On,r_1 \\On,',
  ',Cpo(r),Rcpo(r_1;r),r_1 \\On,r \\On,'
);
t(
  'stepC r1On past Rcpo',
  ',Cpo(r),Rcpo(r_1;r),r_1 \\On,r \\On,',
  ',Cpo(r),r_1 \\On,Rcpo(r_1;r),r \\On,'
);
t(
  'stepD rOn past Rcpo left? rOn left past Rcpo',
  ',Cpo(r),r_1 \\On,Rcpo(r_1;r),r \\On,',
  ',Cpo(r),r_1 \\On,r \\On,Rcpo(r_1;r),'
);
t(
  'stepE rOn past r1On left',
  ',Cpo(r),r_1 \\On,r \\On,Rcpo(r_1;r),',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);

// How to get r1 nPu now that we know fold needs it - from then0 pattern with release?
// then0 starts with r1 nPu. Can we introduce via axioms of assign / temp?
t(
  'create nPu from empty with Tm?',
  ',&Tm(r_10),',
  ',r_1 \\nPu,&Tm(r_10),'
);

// Copy via undup of i nPu then rename — need Ps
// Get Ps from gradual In: \In Ps i means In related to i - different from i Ps r1

// rules of node ring / continuity?
t(
  'Pc implies Ps chain',
  ',r_1 \\Pc r_10,\\In \\Ps i,',
  ',r_1 \\Pc r_10,\\In \\Ps i,i \\Ps r_1,'
);
