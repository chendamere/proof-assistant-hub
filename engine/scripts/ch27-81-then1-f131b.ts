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

const alt131 = fp(
  join(
    (() => {
      const A = split(steps[130]!);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);

let cur = alt131;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();

// Park Cpo(r10)|r10On to the right past r1On first? Or left out of fold zone.
// Goal: Cpo(r)|rOn|r1On|Rcpo(r1) contig
// Current: Is(r1)|Cpo(r)|rOn|Rcpo(r1)|Cpo(r10)|r10On|r1On|Os

// Move Rcpo(r1) right past Cpo10, r10On
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (!swapAt(iRc, '1 Rcpo(r1) past Cpo10')) process.exit(1);
}
show();
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (!swapAt(iRc, '2 Rcpo(r1) past r10On')) process.exit(1);
}
show();
// Now: Cpo(r)|rOn|Cpo10|r10On|Rcpo(r1)|r1On|Os
// Move Cpo10 past rOn leftward out: past rOn, Cpo(r), Is(r1)...
{
  const A = split(cur);
  const iC10 = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  // swap left repeatedly until left of Cpo(r)
  for (let k = 0; k < 5; k++) {
    const B = split(cur);
    const i = B.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iC = B.findIndex((x) => kk(x) === kk('Cpo(r)'));
    if (i < iC) break;
    if (!swapAt(i - 1, `3 Cpo10 left past ${kk(B[i - 1]!)}`)) break;
  }
}
show();
// Similarly r10On
{
  for (let k = 0; k < 5; k++) {
    const B = split(cur);
    const i = B.findIndex((x) => kk(x) === kk('r_10 \\On'));
    const iC = B.findIndex((x) => kk(x) === kk('Cpo(r)'));
    if (i < iC) break;
    if (!swapAt(i - 1, `4 r10On left past ${kk(B[i - 1]!)}`)) break;
  }
}
show();

// Want Cpo(r)|rOn|r1On|Rcpo — move r1On left past Rcpo
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('r1On/Rcpo', iR1, iRc);
  if (iR1 === iRc + 1) {
    if (!swapAt(iRc, '5 r1On left past Rcpo')) {
      console.log('blocked Rcpo↔r1On');
    }
  }
}
show();

// Try create i Ps r1 and transfer nPu
console.log('\n--- Ps / nPu transfer ---');
console.log(
  'add i Ps r1',
  just(
    81,
    cur,
    join(
      (() => {
        const A = split(cur);
        const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
        const n = [...A];
        n.splice(iN + 1, 0, 'i \\Ps r_1');
        return n;
      })()
    ),
    hyp
  ) ?? 'null'
);

// From In Ψ somehow get Ps?
console.log(
  'In to Ps?',
  just(81, ',\\In \\Ps i,', ',\\In \\Ps i,i \\Ps r_1,', hyp) ?? 'null'
);

// r1 Pc r10 — can yield Ps?
console.log(
  'Pc related Ps',
  just(81, ',r_1 \\Pc r_10,', ',r_1 \\Pc r_10,i \\Ps r_1,', hyp) ?? 'null'
);

// Use hyp?
const hypL = hyp?.leftSide;
const hypR = hyp?.rightSide;
console.log('hyp L', hypL);
console.log('hyp R', hypR);

// Check if we can introduce r1 nPu from hyp or release Os
console.log(
  'Os to nPu',
  just(81, ',r_1 \\Os,', ',r_1 \\nPu,r_1 \\Os,', hyp) ?? 'null'
);
console.log(
  'dup nPu then transfer name via identical?',
  just(81, ',i \\nPu,r_1 \\On,', ',i \\nPu,r_1 \\nPu,r_1 \\On,', hyp) ?? 'null'
);

// IndependentItem: r1 nPu from unfolding something in Rcpo expand reverse without matching nPu?
// thm: maybe IsCpo(r1)|Rcpo(r1) with soft?

// Look at thenp0 clearer for r1 nPu creation
console.log(
  '\nsearch legal add of r1 nPu from alt131 excerpt'
);
{
  const excerpt = ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,';
  const candidates = [
    ',r_1 \\nPu,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
    ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
    ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
  ];
  for (const c of candidates) {
    console.log(just(81, excerpt, c, hyp) ?? 'null', '←', c.slice(0, 40));
  }
}
