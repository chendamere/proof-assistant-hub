import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('drop Rcpo(i) via r10Pu thm-R-i-null', ',r_10 \\Pu,Rcpo(i;r_10),', ',r_10 \\Pu,');
t('re-add Rcpo(i) via r10Pu', ',r_10 \\Pu,', ',r_10 \\Pu,Rcpo(i;r_10),');
t(
  'drop Is|r10Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add Is|r10Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'drop with Pc after',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  're-add with Pc after',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);

// After drop Rcpo: Is past nPcr with full left context?
t(
  'full left Is past nPcr no Rcpo',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'Is past Pc no Rcpo full left with nPcr',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is past Pc no Rcpo no nPcr',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is past Pc no Rcpo with nPcr left no iOn',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),'
);

// After drop: park nPcr right of Is past Pc: get nPcr|Pc|Is or Pc|nPcr|Is then re-add Rcpo
// Goal R133: nPcr|Pc|Is(r1)|Is|Rcpo|Cpo|On|Rcpo(r1)
// From after drop Pu and Rcpo: nPcr|Is|Pc|Is(r1)|Cpo|On|Rcpo(r1)
// Is past Pc: nPcr|Pc|Is|Is(r1)|... — need no blocker
// Then Is past Is(r1): nPcr|Pc|Is(r1)|Is|...
// Then re-add Rcpo after Is

t(
  'path after both drops: Is past Pc',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),'
);
t(
  'then Is past Is(r1)',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Cpo(r_10),'
);
t(
  're-add Rcpo after Is with r10Pu',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),'
);
t(
  're-add Rcpo after Is without Pu via thm-Rcpo-null need iPu',
  ',IsCpo(i;r_10),i \\Pu,',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),'
);
t(
  're-add Rcpo bare after Is?',
  ',IsCpo(i;r_10),Cpo(r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),'
);
t(
  're-add via Is|Rcpo from elsewhere rcpo-12?',
  ',IsCpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),'
);
