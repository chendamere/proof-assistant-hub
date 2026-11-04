import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';

const hyp = hypFor(81, 1);
let s = stepsFor(81, 'then', 1).map(fp)[132]!;
const tgt = stepsFor(81, 'then', 1).map(fp)[133]!;
const path: string[] = [s];

function go(nxt: string, label: string): boolean {
  if (fp(nxt) === s) {
    console.log(label, 'NOOP');
    return false;
  }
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

console.log('start', s);

// 63-style with r10 Pu
go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 Is past Pu'
);
go(
  s.replace('r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),', 'r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'),
  '2 Is past Rcpo'
);
console.log('after 2', s);
// Pu|Rcpo|Is|Pc|Is(r1)|Cpo...

t(
  'drop Pu|Rcpo with Is after',
  s,
  s.replace('r_10 \\Pu,Rcpo(i;r_10),', 'r_10 \\Pu,')
);

// Move Is past Pc, Is(r1), ... to clear after Rcpo
go(
  s.replace('IsCpo(i;r_10),r_1 \\Pc r_10,', 'r_1 \\Pc r_10,IsCpo(i;r_10),'),
  '3 Is past Pc (left has Pu|Rcpo and In...)'
);

// What if we first move Pu|Rcpo to the end?
t(
  'Rcpo past Is from Pu|Rcpo|Is',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);

// Drop with only Cpo after?
t('Pu|Rcpo|Cpo', ',r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),', ',r_10 \\Pu,Cpo(r_10),');
t('Pu|Rcpo|Is(r1)', ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(r_1;r),', ',r_10 \\Pu,IsCpo(r_1;r),');
t('Pu|Rcpo|Pc', ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,', ',r_10 \\Pu,r_1 \\Pc r_10,');
t('Pu|Rcpo|Os', ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Os,', ',r_10 \\Pu,r_1 \\Os,');
t('Pu|Rcpo|Tm', ',r_10 \\Pu,Rcpo(i;r_10),&Tm(r_10),', ',r_10 \\Pu,&Tm(r_10),');
t('Pu|Rcpo|On', ',r_10 \\Pu,Rcpo(i;r_10),r_10 \\On,', ',r_10 \\Pu,r_10 \\On,');

// Bubble Rcpo (with Pu) to before Tm at end
console.log('\n--- bubble Pu|Rcpo to end ---');
// from after 2: ...nPcr|Pu|Rcpo|Is|Pc|Is(r1)|Cpo|On|Rcpo(r1)|Os|Tm
// Move Is, Pc, Is(r1), Cpo, On, Rcpo(r1), Os past? Better: move Pu past Rcpo back, use different approach

// nPu past Is(i;r) with full context
t(
  'nPu past Is(i;r) full after 2',
  s.replace('r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),', 'IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'), // back
  'x'
);

// Fresh from start-like after drop Pu path - test nPu past Is(i;r) 
const mid =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),i \\On,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t(
  'nPu past Is(i;r) mid',
  mid,
  mid.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,')
);
t(
  'nPu past Is(i;r) bare +nPcr',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,',
  ',IsCpo(i;r),i \\nPu,r_10 \\nPc r,'
);
t(
  'nPu past Is(i;r) +In',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,r_10 \\nPc r,'
);

// Alternative: drop Rcpo at end by bubbling Rcpo to end with Pu
// Reset s to after step 2
s = stepsFor(81, 'then', 1).map(fp)[132]!;
path.length = 0;
path.push(s);
go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 Is past Pu'
);
go(
  s.replace('r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),', 'r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'),
  '2 Is past Rcpo'
);

// Move Is past Pc, Is(r1), Cpo, On, Rcpo(r1), Os — leave Pu|Rcpo before Tm
const moves: [string, string, string][] = [
  ['Is past Pc', 'IsCpo(i;r_10),r_1 \\Pc r_10,', 'r_1 \\Pc r_10,IsCpo(i;r_10),'],
  ['Is past Is(r1)', 'IsCpo(i;r_10),IsCpo(r_1;r),', 'IsCpo(r_1;r),IsCpo(i;r_10),'],
  ['Is past Cpo', 'IsCpo(i;r_10),Cpo(r_10),', 'Cpo(r_10),IsCpo(i;r_10),'],
  ['Is past On', 'IsCpo(i;r_10),r_10 \\On,', 'r_10 \\On,IsCpo(i;r_10),'],
  ['Is past Rcpo(r1)', 'IsCpo(i;r_10),Rcpo(r_1;r),', 'Rcpo(r_1;r),IsCpo(i;r_10),'],
  ['Is past Os', 'IsCpo(i;r_10),r_1 \\Os,', 'r_1 \\Os,IsCpo(i;r_10),'],
];
for (const [lab, a, b] of moves) {
  if (!s.includes(a)) {
    console.log(lab, 'missing pattern', a, 'in', s);
    break;
  }
  if (!go(s.replace(a, b), lab)) break;
}
console.log('parked?', s);
t('drop now', s, s.replace('r_10 \\Pu,Rcpo(i;r_10),', 'r_10 \\Pu,'));
