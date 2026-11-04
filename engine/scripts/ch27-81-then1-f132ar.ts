import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';

const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const tgt = steps[133]!;
let s = steps[132]!;
const path: string[] = [s];

function go(nxt: string, label: string): boolean {
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = fp(nxt);
    path.push(s);
    return true;
  }
  console.log('  want', fp(nxt));
  return false;
}
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

console.log('start', s);

// Keep Pu! Drop Rcpo via thm-R-i-null with r10 Pu contiguous
t(
  'drop Rcpo keep Pu from start Is|Pu|Rcpo',
  s,
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),r_10 \\Pu,')
);
t(
  'Is past Rcpo first: Is|Pu|Rcpo → Rcpo|Is|Pu? or Pu|Rcpo with Is past',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'
);
t(
  'Is past Pu (to get Pu|Is|Rcpo then Is past Rcpo?)',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'drop Rcpo from Pu|Rcpo bare',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'drop Rcpo from Is|Pu|Rcpo +Pc Is(r1) full',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),'
);

// 63 pattern: Is past Rcpo while Pu stays contiguous with Rcpo
// Is|Pu|Rcpo → Is past Rcpo needs adjacent Is|Rcpo. So move Pu out first or Is|Rcpo|Pu
t(
  'Pu past Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'Is|Rcpo|Pu drop? no — need Pu|Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);

// Try: park left blockers past Is|Pc region, then Is past Pc, then restore
// From after drop Pu + Rcpo past Pc + Is(r1) past Rcpo:
// In|nPu|Is(i;r)|iOn|nPcr|Is|Pc|Is(r1)|Rcpo
go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 drop Pu'
);
go(
  s.replace('IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,', 'IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'),
  '2 Rcpo past Pc'
);
go(
  s.replace('Rcpo(i;r_10),IsCpo(r_1;r),', 'IsCpo(r_1;r),Rcpo(i;r_10),'),
  '3 Is(r1) past Rcpo'
);

// Bubble In past nPcr, Is, Pc, Is(r1) to just before Rcpo
console.log('\n--- bubble left past Is|Pc|Is(r1) ---');
t('In past nPcr', ',\\In \\Ps i,r_10 \\nPc r,', ',r_10 \\nPc r,\\In \\Ps i,');
t('In past Is', ',r_10 \\nPc r,\\In \\Ps i,IsCpo(i;r_10),', ',r_10 \\nPc r,IsCpo(i;r_10),\\In \\Ps i,');
t('In past Pc', ',IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,', ',IsCpo(i;r_10),r_1 \\Pc r_10,\\In \\Ps i,');
t('In past Is(r1)', ',r_1 \\Pc r_10,\\In \\Ps i,IsCpo(r_1;r),', ',r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,');
t('In past Rcpo', ',IsCpo(r_1;r),\\In \\Ps i,Rcpo(i;r_10),', ',IsCpo(r_1;r),Rcpo(i;r_10),\\In \\Ps i,');

// nPu past Is (already know works), past Pc, etc.
t(
  'nPu past Pc with Is(r1) Rcpo',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'nPu past Is(r1)',
  ',r_1 \\Pc r_10,i \\nPu,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),i \\nPu,Rcpo(i;r_10),'
);
t(
  'nPu past Rcpo',
  ',IsCpo(r_1;r),i \\nPu,Rcpo(i;r_10),',
  ',IsCpo(r_1;r),Rcpo(i;r_10),i \\nPu,'
);

// Is(i;r) past nPcr works bare; past Is(i;r10)?
t(
  'Is(i;r) past Is after nPcr',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past Pc',
  ',IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),Rcpo(i;r_10),'
);
