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

// After parking Cpo|On left of Pc, can Rcpo(r1) past Pc with Cpo|On before?
t(
  'Cpo|On|Pc|Rcpo(r1)',
  ',Cpo(r_10),r_10 \\On,r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'On|Pc|Rcpo(r1)',
  ',r_10 \\On,r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',r_10 \\On,Rcpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'Pc|Rcpo(r1) bare',
  ',r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),r_1 \\Pc r_10,'
);
// Move On left past Cpo past Is with nPu after Is
t(
  'Is|Cpo with nPu after Is',
  ',IsCpo(i;r_10),i \\nPu,Cpo(r_10),',
  ',Cpo(r_10),IsCpo(i;r_10),i \\nPu,'
);
t(
  'Is|Cpo with nPu between',
  ',IsCpo(i;r_10),i \\nPu,Cpo(r_10),',
  ',IsCpo(i;r_10),Cpo(r_10),i \\nPu,'
);
t(
  'Rcpo|nPu|Is|Cpo',
  ',Rcpo(i;r_10),i \\nPu,IsCpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),i \\nPu,Cpo(r_10),IsCpo(i;r_10),'
);
// END-of-expr trick: move Tm and Os and Rcpo(r1) and Is(r1) and Cpo and On to LEFT of Rcpo
// by cutting the expression mentally — use consecutive left moves of the RIGHTMOST item

// Can we delete &Tm temporarily?
t('drop Tm', ',r_1 \\Os,&Tm(r_10),', ',r_1 \\Os,');
t('drop Os', ',Rcpo(r_1;r),r_1 \\Os,', ',Rcpo(r_1;r),');

// What if Rcpo|Is|Pc is followed by items that are "same" as hyp?
// Try Is past Pc when right is only &Tm — with Rcpo left
t(
  'Rcpo|Is|Pc|Tm',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,&Tm(r_10),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),&Tm(r_10),'
);

// WITHOUT Rcpo(i), with nPcr parked RIGHT of Pc:
t(
  'Is|Pc|nPcr',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'Is|Pc|nPcr|Os',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,r_1 \\Os,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Os,'
);
t(
  'Is|nPcr|Pc — nPcr past Pc then Is past Pc',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,'
);
t(
  'then Is|Pc|nPcr',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,'
);
