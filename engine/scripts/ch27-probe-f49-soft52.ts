import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let d = 0,
    st = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') d--;
    else if (s[i] === ',' && d === 0) {
      const p = s.slice(st, i).trim();
      if (p) items.push(p);
      st = i + 1;
    }
  }
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
console.log('L49', split(L).map(kk).join(' | '));
console.log('R49', split(R).map(kk).join(' | '));

// 49: move Is(r1)|Pc from front to after Is(i;r10); move Is(i;r) past Cpo cluster
// Soft null Rcpo(i;r) to help Is past?
t(
  'soft drop Rcpo(i;r) contiguous with Is(i;r10)? wrong pair',
  ',IsCpo(i;r_10),Rcpo(i;r),',
  ',IsCpo(i;r_10),'
);
t(
  'soft drop Rcpo(i;r) with Is(i;r)',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),'
);
t(
  'Is(i;r) past Cpo with In Pn after',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),`,
  `,i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),`
);
t(
  'Is(i;r) past Cpo only',
  `,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,`,
  `,Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,`
);
t(
  'Is(i;r) past Cpo|rOn',
  `,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,`,
  `,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,`
);
t(
  'Is(i;r) past Cpo|rOn|iOn',
  `,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,`,
  `,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,`
);
t(
  'Is(i;r) past Cpo|rOn|iOn|In',
  `,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),`,
  `,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),`
);

// Is(r1) past things with soft null of Rcpo(r1)
t(
  'soft drop Rcpo(r1) from end pair',
  ',Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,',
  ',Rcpo(i;r),r_1 \\Os,'
);
t(
  'Is(r1) past nPcr with empty left of Is(r1) except nPu',
  `,i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r),`
);
t(
  'Is(r1)|Pc leapfrog past nPcr|Is|Cpo|rOn|iOn|In',
  `,i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
