import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// After re-B1 from parked: Is|nPcr|nPu|Is(i;r)|Pc|In|iOn|Is(r1)|Rcpo
t(
  'MEGA Is past nPcr|nPu|Is(i;r)|Pc|In|iOn|Is(r1)',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,\\In \\Ps i,i \\On,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
t(
  'MEGA Is past nPcr|nPu|Is(i;r)|Pc|Is(r1) (In iOn already past Is(r1)?)',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
t(
  'Is past nPcr only',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,`
);
t(
  'Is leapfrog past nPcr|nPu|Is(i;r) to before Pc',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`
);
// From after15 WITHOUT parking In first: B1 then mega
t(
  'from after15 B1: Is|nPcr|nPu|Is(i;r)|In|iOn|Pc|Is(r1)|Rcpo mega to before Rcpo',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
// B2 then empty left by moving Is to front again? 
// After B2 Is is next to Pc with left junk — B1-reverse: move Is left to front past the left junk (already at right of junk)
// Shorter path from after15:
// 1) B1 Is to front
// 2) MEGA if works

// Also try clearing nPcr via L nPcr past Is|Pc after getting nPcr adj Is
// From Is(i;r)|nPcr|nPu|Is|Pc: swap to get nPcr|Is 
t(
  'Is(i;r)|nPcr ↔ ',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`
);
t(
  'then nPcr past Is(i;r)|nPu|Is|Pc',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`
);
t(
  'nPu past Is(i;r)|Is|Pc after nPcr parked (h)',
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,`
);
t(
  'wait h needs nPu|Is(i;r)|Is|Pc — nPu left of Is(i;r)',
  `,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
t(
  'from Is(i;r)|nPu|Is|Pc: move Is(i;r) left? already front; leapfrog nPu past Is|Pc with Is(i;r) left',
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
t(
  'Is(i;r) past nPu|Is|Pc',
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),`
);
t(
  'Is(i;r) past nPcr|nPu|Is|Pc',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),`
);
