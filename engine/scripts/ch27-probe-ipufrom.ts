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
const L = stepsFor(81, 'then', 1).map(fp)[130]!;

function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// False-friend checks
t('Is10 add iPu', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),i \\Pu,');
t('Is10 add r10Pu', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),r_10 \\Pu,');
t('Is(i;r) add iPu', ',IsCpo(i;r),', ',IsCpo(i;r),i \\Pu,');
t('Is(i;r) add rPu', ',IsCpo(i;r),', ',IsCpo(i;r),r \\Pu,');

// rcpo-39 with correct nPc to r_10
t(
  'rcpo39 nPc r_10',
  ',IsCpo(i;r_10),r_10 \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r_10,Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'rcpo39 j=i nPc r_10',
  ',IsCpo(i;r_10),i \\nPc r_10,i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r_10,Rcpo(i;r_10),i \\Pu,'
);

// Use IsCpo(i;r)+Rcpo(i;r) with i Pu - we have Is(i;r) but Rcpo is (i;r10)
// Can we get Rcpo(i;r) from somewhere / convert?

// null with matching: need i Pu next to Rcpo(i;r_10)
// Can i nPu work with rcpo-24/25?
t('rcpo-24 drop with iPu', ',i \\Pu,Rcpo(i;r_10),', ',i \\Pu,');
t('rcpo-25 expand i nPu Rcpo(i;r10)', ',i \\nPu,Rcpo(i;r_10),', ',i \\nPu,Cpo(r_10),r_10 \\On,i \\On,Rcpo(i;r_10),');
t('rcpo-25 fold', ',i \\nPu,Cpo(r_10),r_10 \\On,i \\On,Rcpo(i;r_10),', ',i \\nPu,Rcpo(i;r_10),');

// Full L: add i Pu after IsCpo(i;r10) via whatever
{
  const A = split(L);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'i \\Pu');
  t('full add iPu after Is10', L, join(n));
}
{
  const A = split(L);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'i \\Pu');
  t('full add iPu after Is(i;r)', L, join(n));
}
{
  const A = split(L);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const n = [...A];
  n[iN!] = 'i \\Pu';
  t('full nPu→Pu', L, join(n));
}

// Drop Rcpo via parking Is past Rcpo then null with... 
// User: swap IsCpo past Rcpo, drop Rcpo via null while i0 Pu contiguous
t('Is past Rcpo then', ',IsCpo(i;r_10),Rcpo(i;r_10),', ',Rcpo(i;r_10),IsCpo(i;r_10),');

// After Is past Rcpo: Rcpo|Is — need iPu|Rcpo for null, so iPu before Rcpo
t(
  'iPu|Rcpo|Is drop',
  ',i \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);

// How does 63 get i0 Pu next to Rcpo? They already have i0 Pu in the formula.
// For us: transfer Pu via Ps? We don't have Ps.

// Check def-IsCPO unfold for i Pu generation
t(
  'def-IsCPO?',
  ',IsCpo(i;r),',
  ',i \\nPc r,Cpo(r),r \\On,i \\On,'
);
t(
  'def-IsCPO with Rcpo',
  ',IsCpo(i;r),',
  ',i \\nPc r,i \\Pc r_0,Cpo(r),r \\Pu,r \\On,i \\On,Rcpo(i;r),'
);

// Search: can reverse rcpo-26 give Pus?
t('rev rcpo-26', ',IsCpo(i;r_10),Rcpo(i;r_10),', ',i \\Pu,r_10 \\Pu,');
t('rcpo-26 forward soft', ',IsCpo(i;r_10),Rcpo(i;r_10),', ',\\sim,i \\Pu,r_10 \\Pu,');
