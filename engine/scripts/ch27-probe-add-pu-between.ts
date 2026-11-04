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

let cur = steps[132]!;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}

{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  go(join(n), 'drop Pu');
}
swapAt(
  split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')),
  'Is past Rcpo'
);
console.log('cur', split(cur).map(kk).join(' | '));

// add Pu between Rcpo and Is
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  n.splice(iRc + 1, 0, 'r_10 \\Pu');
  go(join(n), 'add Pu between Rcpo|Is');
}

// bare probes
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'bare add between',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',Rcpo(i;r_10),r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'bare Is|Pu past with Rcpo left',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,',
  ',Rcpo(i;r_10),r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'drop Rcpo from Rcpo|Is|Pu',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'drop Rcpo from Rcpo|Pu|Is',
  ',Rcpo(i;r_10),r_10 \\Pu,IsCpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'Is past Pc bare with only Os after',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_1 \\Os,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_1 \\Os,'
);
t(
  'Is past Pc bare with Tm after',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,&Tm(r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),&Tm(r_10),'
);
t(
  'Is past Pc with nPcr left Tm after',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,&Tm(r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),&Tm(r_10),'
);
// Move ALL right items left of Is|Pc using Cpo left past everything — Cpo past On failed
// Drop Cpo(r10)+On into Rcpo via rcpo-25? needs matching nPu
t(
  'rcpo-25 fold Cpo(r10)',
  ',Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),'
);
t(
  'rcpo-25 with r10 nPu',
  ',r_10 \\nPu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',r_10 \\nPu,Rcpo(r_1;r),'
);
// Drop Rcpo(r1) via R-i-null with r1 Pu?
t(
  'drop Rcpo(r1) with r1 Pu',
  ',r_1 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pu,'
);
t(
  'drop Rcpo(r1) with r10 Pu',
  ',r_10 \\Pu,Rcpo(r_1;r),',
  ',r_10 \\Pu,'
);
