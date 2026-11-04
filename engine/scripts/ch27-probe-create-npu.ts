import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { just, hypFor } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = [...axioms, ...definitions, ...theorems];

// Find hard rules that introduce nPu on right without nPu on left
const hits: string[] = [];
for (const r of all) {
  const L = r.leftSide ?? '';
  const R = r.rightSide ?? '';
  if (R.includes('\\nPu') && !L.includes('\\nPu') && !R.includes('\\sim') && !R.includes('\\Bb')) {
    hits.push(`${r.id}: ${L} => ${R}`);
  }
}
console.log('hard rules adding nPu:', hits.length);
for (const h of hits.slice(0, 40)) console.log(h);

console.log('\n--- probes ---');
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Path to fold zone then try create r1 nPu
t(
  'rcpo-34 move On',
  ',Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\nPc r,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'Is nPc left past rOn Cpo',
  ',Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\nPc r,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);

// Once Is|nPc|Cpo|rOn|r1On|Rcpo — fold with synthesized nPu
t(
  'fold zone + r1nPu',
  ',IsCpo(r_1;r),r_1 \\nPc r,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPc r,r_1 \\nPu,Rcpo(r_1;r),'
);

// Can i nPu + IsCpo(i;r) + something give us r1 nPu through hyp?
// Two IsCpos sharing r
t(
  'two IsCpo create Ps',
  ',IsCpo(i;r),IsCpo(r_1;r),',
  ',IsCpo(i;r),IsCpo(r_1;r),i \\Ps r_1,'
);
