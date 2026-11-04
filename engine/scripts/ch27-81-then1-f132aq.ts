import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';

const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const tgt = steps[133]!;
let s = steps[132]!;

function go(nxt: string, label: string): boolean {
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = fp(nxt);
    return true;
  }
  return false;
}
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

console.log('start', s);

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
console.log('after 3', s);
// now: nPcr|Is|Pc|Is(r1)|Rcpo|Cpo...
// want: nPcr|Pc|Is(r1)|Is|Rcpo|Cpo...

t(
  'Is past Pc with Is(r1)|Rcpo after, nPcr left',
  s,
  s.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
    'r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
  )
);

// park iOn past nPcr, Is, Pc → between Pc and Is(r1)
go(s.replace('i \\On,r_10 \\nPc r,', 'r_10 \\nPc r,i \\On,'), '4a iOn past nPcr');
go(s.replace('i \\On,IsCpo(i;r_10),', 'IsCpo(i;r_10),i \\On,'), '4b iOn past Is');
go(s.replace('i \\On,r_1 \\Pc r_10,', 'r_1 \\Pc r_10,i \\On,'), '4c iOn past Pc');
console.log('after 4', s);
// nPcr|Is|Pc|iOn|Is(r1)|Rcpo

t(
  'Is past nPcr after iOn park',
  s,
  s.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);

// move Is(i;r) and nPu out of the way?
t(
  'Is(i;r) past nPcr',
  s,
  s.replace(
    'IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
    'r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),'
  )
);
t(
  'nPu past Is(i;r) then past nPcr?',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,',
  ',IsCpo(i;r),i \\nPu,r_10 \\nPc r,'
);

// 63 pattern: get i Pu, drop Rcpo, Is past Pc without Rcpo+nPcr issue
// How to get i Pu? rcpo-3 adds r10 Pu. Need different rule for i Pu.
// Maybe unfold Is(i;r) → i nPc | r Pu, convert? Or from nPu somehow?

t(
  'nPu to Pu? undup/flip',
  ',i \\nPu,',
  ',i \\Pu,'
);

// After drop Rcpo: try Is past Pc with only Is(r1) after (nPcr left)
t(
  'Is past Pc nPcr left no Rcpo Is(r1) after',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),'
);

// Move nPcr past entire Is|Pc|Is(r1) cluster by: Is past nPcr first
// What's blocking Is past nPcr? Try removing left pieces one by one
const base =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t(
  'Is past nPcr: In+nPu+Is(i;r) left, iOn between Pc and Is(r1)',
  base,
  base.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);
t(
  'without nPu',
  base.replace('i \\nPu,', ''),
  base.replace('i \\nPu,', '').replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);
t(
  'without Is(i;r)',
  base.replace('IsCpo(i;r),', ''),
  base.replace('IsCpo(i;r),', '').replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);
t(
  'without nPu and Is(i;r)',
  base.replace('i \\nPu,IsCpo(i;r),', ''),
  base.replace('i \\nPu,IsCpo(i;r),', '').replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);
t(
  'without In',
  base.replace('\\In \\Ps i,', ''),
  base.replace('\\In \\Ps i,', '').replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
  )
);

// Can we move Is(i;r) past nPcr|Is|Pc to park it right?
t(
  'Is(i;r) past nPcr exact cur',
  s,
  s.replace('IsCpo(i;r),r_10 \\nPc r,', 'r_10 \\nPc r,IsCpo(i;r),')
);
t(
  'nPu past nPcr',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),'
);
