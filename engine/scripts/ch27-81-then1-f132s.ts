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

{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  go(join(n), '1 drop Pu');
}
swapAt(
  split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')),
  '2 Is past Rcpo'
);

// add Pu after Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  go(join(n), '3 add Pu');
}
show('Rcpo|Is|Pu|Pc');

// Bubble Pu right toward Rcpo(r1)
{
  for (let g = 0; g < 12; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iPu < 0 || iPu + 1 === iR1 || iPu > iR1) break;
    if (!swapAt(iPu, `4 Pu past ${kk(A[iPu + 1]!)}`)) {
      console.log('Pu stuck before', kk(A[iPu + 1]!));
      break;
    }
  }
}
show('Pu near Rcpo(r1)');

// Drop Rcpo(r1) via R-i-null if Pu|Rcpo(r1) or Rcpo(r1)|Pu
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('Pu', iPu, 'Rcpo(r1)', iR1, 'adj', Math.abs(iPu - iR1));
  if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    go(join(n), '5 drop Rcpo(r1)');
  }
}
show('after drop r1');

// Also try drop Cpo+On by moving them and folding — or move Os and everything
// Probe: Is past Pc with Rcpo left and only Os after — need Is|Pc|Os
console.log(
  'probe Is|Pc|Os Rcpo left',
  just(
    81,
    ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,r_1 \\Os,',
    ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),r_1 \\Os,',
    hyp
  ) ?? 'null'
);
console.log(
  'probe Is|Pc only Rcpo left',
  just(
    81,
    ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
    ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),',
    hyp
  ) ?? 'null'
);

// Without Rcpo(i): Is|Pc|Os
console.log(
  'probe Is|Pc|Os no Rcpo',
  just(81, ',IsCpo(i;r_10),r_1 \\Pc r_10,r_1 \\Os,', ',r_1 \\Pc r_10,IsCpo(i;r_10),r_1 \\Os,', hyp) ??
    'null'
);
