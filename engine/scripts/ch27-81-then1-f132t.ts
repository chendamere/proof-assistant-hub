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
const steps = stepsFor(81, 'then', 1).map(fp);
const TARGET = steps[133]!;

let cur = steps[132]!;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show(tag: string) {
  console.log(tag, split(cur).map(kk).join(' | '));
}
function t(n: string, a: string, b: string) {
  console.log('P', n, just(81, a, b, hyp) ?? 'null');
}

// Can tail items move left past Pc / Is / Rcpo?
t('Os past Tm', ',r_1 \\Os,&Tm(r_10),', ',&Tm(r_10),r_1 \\Os,');
t('Os past Rcpo(r1)', ',Rcpo(r_1;r),r_1 \\Os,', ',r_1 \\Os,Rcpo(r_1;r),');
t('Tm past Os', ',r_1 \\Os,&Tm(r_10),', ',&Tm(r_10),r_1 \\Os,');
t(
  'Os left past Pc',
  ',r_1 \\Pc r_10,r_1 \\Os,',
  ',r_1 \\Os,r_1 \\Pc r_10,'
);
t(
  'Tm left past Pc',
  ',r_1 \\Pc r_10,&Tm(r_10),',
  ',&Tm(r_10),r_1 \\Pc r_10,'
);
t(
  'entire tail left: move Os then Tm before Rcpo|Is|Pc — Os past Is',
  ',IsCpo(i;r_10),r_1 \\Os,',
  ',r_1 \\Os,IsCpo(i;r_10),'
);
t(
  'Os past Rcpo(i)',
  ',Rcpo(i;r_10),r_1 \\Os,',
  ',r_1 \\Os,Rcpo(i;r_10),'
);

// KEY: temporarily remove trailing items by moving them into hyp-side? can't.
// Split expression? no.

// Change TeX: put &Tm and Os earlier in the chain before the Is/Pc reorder mid-steps
// Check if steps 132 can be rewritten so Os/Tm are left of the cluster already

console.log('\n--- try move Os,Tm left from L132 ---');
{
  const A = split(cur);
  // bubble Os left
  let iOs = A.findIndex((x) => kk(x) === kk('r_1 \\Os'));
  while (iOs > 0) {
    const label = `Os left past ${kk(A[iOs - 1]!)}`;
    if (!swapAt(iOs - 1, label)) break;
    iOs = split(cur).findIndex((x) => kk(x) === kk('r_1 \\Os'));
  }
}
show('Os parked');
{
  let iTm = split(cur).findIndex((x) => kk(x) === kk('&Tm(r_10)'));
  while (iTm > 0) {
    const A = split(cur);
    iTm = A.findIndex((x) => kk(x) === kk('&Tm(r_10)'));
    if (iTm <= 0) break;
    if (!swapAt(iTm - 1, `Tm left past ${kk(A[iTm - 1]!)}`)) break;
  }
}
show('Tm parked');
