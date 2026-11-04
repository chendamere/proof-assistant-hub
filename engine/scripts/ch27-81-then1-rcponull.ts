import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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

function t(name: string, L: string, R: string) {
  console.log(name, just(81, L, R, hyp) ?? 'null');
}

// thm-Rcpo-null style drops
t(
  'drop Rcpo(i) with i nPu contig (63-style)',
  ',i \\nPu,Rcpo(i;r),IsCpo(i;r),',
  ',i \\nPu,IsCpo(i;r),'
);
t(
  'drop Rcpo(i) with IsCpo before',
  ',IsCpo(i;r),i \\nPu,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,'
);
t(
  'drop Rcpo(i) IsCpo|Rcpo|nPu',
  ',IsCpo(i;r),Rcpo(i;r),i \\nPu,',
  ',IsCpo(i;r),i \\nPu,'
);
t(
  'drop Rcpo(i) nPu|IsCpo|Rcpo',
  ',i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),'
);
t(
  'add Rcpo(i) back',
  ',i \\nPu,IsCpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Rcpo(i;r),'
);
t(
  'add Rcpo(i) after nPu',
  ',i \\nPu,IsCpo(i;r),',
  ',i \\nPu,Rcpo(i;r),IsCpo(i;r),'
);
t(
  'IsCpo(i) past Rcpo(i)',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',Rcpo(i;r),IsCpo(i;r),'
);
t(
  'IsCpo(r1) past Rcpo(r1)',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',Rcpo(r_1;r),IsCpo(r_1;r),'
);
t(
  'drop Rcpo(r1) with r1? no nPu — with i nPu',
  ',i \\nPu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',i \\nPu,IsCpo(r_1;r),'
);
t(
  'rcpo-3 add r10 Pu next to IsCpo(i;r10) Rcpo(i;r10)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'rcpo-3 add r10 Pu before Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'add r10 Pu between Rcpo(i;r10) and Pc (fail130)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'add r10 Pu with IsCpo next',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);

// After dropping Rcpo(i), can IsCpo(i) past Cpo with nPu present?
t(
  'Is(i)|Cpo with nPu after, no Rcpo(i)',
  ',IsCpo(i;r),Cpo(r),i \\nPu,r \\On,',
  ',Cpo(r),IsCpo(i;r),i \\nPu,r \\On,'
);
t(
  'Is(i)|Cpo no nPu no Rcpo',
  ',IsCpo(i;r),Cpo(r),r \\On,',
  ',Cpo(r),IsCpo(i;r),r \\On,'
);
t(
  'Is(i)|Cpo with nPu before (blocked before)',
  ',i \\nPu,IsCpo(i;r),Cpo(r),',
  ',i \\nPu,Cpo(r),IsCpo(i;r),'
);
