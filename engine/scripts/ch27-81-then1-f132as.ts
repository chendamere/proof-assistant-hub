import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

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
  return false;
}
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Drop Rcpo context sensitivity
t('Pu|Rcpo bare end', ',r_10 \\Pu,Rcpo(i;r_10),', ',r_10 \\Pu,');
t('Is|Pu|Rcpo bare', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',IsCpo(i;r_10),r_10 \\Pu,');
t('Pu|Is|Rcpo bare', ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),', ',r_10 \\Pu,IsCpo(i;r_10),');
t('Pu|Rcpo|Is bare', ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),', ',r_10 \\Pu,IsCpo(i;r_10),');

// 63: Is past Rcpo with Pu: from Is|Pu|Rcpo → Pu|Is|Rcpo (Is past Pu), then?
// User: swap IsCpo past Rcpo — from Pu|Is|Rcpo → Pu|Rcpo|Is via Is past Rcpo? 
t('Is past Rcpo from Pu|Is|Rcpo', ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),', ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),');
// Or from Is|Rcpo|Pu after Pu past Rcpo: Is past Rcpo → Rcpo|Is|Pu
t('Is past Rcpo from Is|Rcpo|Pu', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,', ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,');

// Full path: park ALL left items to the right of Is|Pc|Is(r1), then Is past Pc
console.log('\n=== FULL PARK PATH ===');
go(s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'), '1 drop Pu');
go(
  s.replace('IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,', 'IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'),
  '2 Rcpo past Pc'
);
go(s.replace('Rcpo(i;r_10),IsCpo(r_1;r),', 'IsCpo(r_1;r),Rcpo(i;r_10),'), '3 Is(r1) past Rcpo');
// cur: In|nPu|Is(i;r)|iOn|nPcr|Is|Pc|Is(r1)|Rcpo|Cpo...

// Move iOn past nPcr, Is, Pc already known; move past Is(r1) too?
go(s.replace('i \\On,r_10 \\nPc r,', 'r_10 \\nPc r,i \\On,'), '4a iOn past nPcr');
go(s.replace('i \\On,IsCpo(i;r_10),', 'IsCpo(i;r_10),i \\On,'), '4b iOn past Is');
go(s.replace('i \\On,r_1 \\Pc r_10,', 'r_1 \\Pc r_10,i \\On,'), '4c iOn past Pc');
go(s.replace('i \\On,IsCpo(r_1;r),', 'IsCpo(r_1;r),i \\On,'), '4d iOn past Is(r1)');
console.log('after iOn', s);

// Move Is(i;r): past nPcr, then need past Is — blocked before. Try past nPcr then unfold? Or go around via Pc side after moving Is first?
// First move nPu past everything
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '5a nPu past Is(i;r)');
go(s.replace('i \\nPu,r_10 \\nPc r,', 'r_10 \\nPc r,i \\nPu,'), '5b nPu past nPcr');
go(s.replace('i \\nPu,IsCpo(i;r_10),', 'IsCpo(i;r_10),i \\nPu,'), '5c nPu past Is');
go(s.replace('i \\nPu,r_1 \\Pc r_10,', 'r_1 \\Pc r_10,i \\nPu,'), '5d nPu past Pc');
go(s.replace('i \\nPu,IsCpo(r_1;r),', 'IsCpo(r_1;r),i \\nPu,'), '5e nPu past Is(r1)');
go(s.replace('i \\nPu,i \\On,', 'i \\On,i \\nPu,'), '5f nPu past iOn');
console.log('after nPu', s);

// Move In
go(s.replace('\\In \\Ps i,IsCpo(i;r),', 'IsCpo(i;r),\\In \\Ps i,'), '6a In past Is(i;r)');
go(s.replace('\\In \\Ps i,r_10 \\nPc r,', 'r_10 \\nPc r,\\In \\Ps i,'), '6b In past nPcr');
go(s.replace('\\In \\Ps i,IsCpo(i;r_10),', 'IsCpo(i;r_10),\\In \\Ps i,'), '6c In past Is');
go(s.replace('\\In \\Ps i,r_1 \\Pc r_10,', 'r_1 \\Pc r_10,\\In \\Ps i,'), '6d In past Pc');
go(s.replace('\\In \\Ps i,IsCpo(r_1;r),', 'IsCpo(r_1;r),\\In \\Ps i,'), '6e In past Is(r1)');
go(s.replace('\\In \\Ps i,i \\On,', 'i \\On,\\In \\Ps i,'), '6f In past iOn');
console.log('after In', s);

// Move Is(i;r) past nPcr|Is|Pc|Is(r1)
go(s.replace('IsCpo(i;r),r_10 \\nPc r,', 'r_10 \\nPc r,IsCpo(i;r),'), '7a Is(i;r) past nPcr');
t(
  '7b Is(i;r) past Is',
  s,
  s.replace('IsCpo(i;r),IsCpo(i;r_10),', 'IsCpo(i;r_10),IsCpo(i;r),')
);
// if 7b fails, try Is past nPcr NOW (only Is(i;r) between nPcr and Is? cur: nPcr|Is(i;r)|Is|Pc...)
t(
  'Is past nPcr with only Is(i;r) between? no — not adjacent',
  'skip',
  'skip'
);

console.log('cur', s);
console.log('tgt', tgt);
