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

function rebuildAlt131SpareNpc(): string {
  let cur = fp(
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
  const stepsLocal: string[] = [cur];
  const go = (nxt: string) => {
    if (!just(81, cur, nxt, hyp)) throw new Error('rebuild fail ' + nxt);
    cur = fp(nxt);
    stepsLocal.push(cur);
  };
  // unfold Is(r1)
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const n = [...A];
    n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
    go(join(n));
  }
  // dup nPc
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN + 1, 0, 'r_1 \\nPc r');
    go(join(n));
  }
  // nPc|nPc|Pu → nPc|Pu|nPc
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    [n[iN + 1], n[iN + 2]] = [n[iN + 2]!, n[iN + 1]!];
    go(join(n));
  }
  // fold
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN, 2, 'IsCpo(r_1;r)');
    go(join(n));
  }
  // park Cpo10|r10On right of r1On already done in prior? bring r1On left past them
  {
    for (let k = 0; k < 5; k++) {
      const A = split(cur);
      const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
      const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
      if (iOn === iRc + 1) break;
      if (iOn > iRc + 1) {
        const n = [...A];
        [n[iOn - 1], n[iOn]] = [n[iOn], n[iOn - 1]];
        if (!just(81, cur, join(n), hyp)) break;
        go(join(n));
      } else break;
    }
  }
  return cur;
}

let cur = rebuildAlt131SpareNpc();
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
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
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();

// Park nPc left of Is(r1)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  console.log('Is/nPc', iIs, iN);
  if (iN === iIs + 1) {
    if (!swapAt(iIs, '1 nPc left past Is')) process.exit(1);
  }
}
show();

// rcpo-54: Is|Cpo|rOn|Rcpo → Is|Rcpo|Cpo|rOn
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iRon = A.findIndex((x) => kk(x) === kk('r \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('54 shape', iIs, iC, iRon, iRc, iC === iIs + 1 && iRon === iC + 1 && iRc === iRon + 1);
  if (iC === iIs + 1 && iRon === iC + 1 && iRc === iRon + 1) {
    const n = [...A];
    n.splice(iC, 3, A[iRc]!, A[iC]!, A[iRon]!);
    if (!go(join(n), '2 rcpo-54')) process.exit(1);
  }
}
show();

// Now: nPc|Is|Rcpo|Cpo|rOn|r1On|...
// Want Cpo|rOn|r1On|Rcpo for fold with r1 nPu
// Move Rcpo right past Cpo, rOn, r1On: nPc|Is|Cpo|rOn|r1On|Rcpo
{
  for (const tok of ['Cpo(r)', 'r \\On', 'r_1 \\On']) {
    const A = split(cur);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iRc >= 0 && iRc + 1 < A.length && kk(A[iRc + 1]!) === kk(tok)) {
      if (!swapAt(iRc, `3 Rcpo past ${tok}`)) break;
    }
  }
}
show();

// Probe fold without nPu (bb) and with creating r1 nPu from nPc?
console.log(
  'fold no nPu',
  just(
    81,
    ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    ',Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Convert r1 nPc to r1 nPu? 
console.log(
  'nPc→nPu',
  just(81, ',r_1 \\nPc r,', ',r_1 \\nPu,', hyp) ?? 'null'
);

// Get r1 nPu via undup i nPu + Ps — create Ps from r1 Pc?
// Or: use rcpo-25 expand in reverse: we already HAVE the expand tokens, need nPu to fold

// Transfer: i nPu with i Ps r1 → r1 nPu. Create i Ps r1 from r1 Pc r10 + i?
console.log(
  'identical from Pc?',
  just(
    81,
    ',i \\nPu,r_1 \\Pc r_10,',
    ',i \\nPu,i \\Ps r_1,r_1 \\Pc r_10,',
    hyp
  ) ?? 'null'
);

// After having Cpo|rOn|r1On|Rcpo, insert r1 nPu before Cpo via... 
// unfold/fold of something else?

// Check rcpo-25 with nPc instead of nPu? 
console.log(
  'fold with nPc before',
  just(
    81,
    ',r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    ',r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Bring nPc before Cpo in current state and try fold with nPc
{
  const A = split(cur);
  console.log('cur for fold attempt', split(cur).map(kk).join(' | '));
  // expect ...|nPc|Is|Cpo|rOn|r1On|Rcpo or ...|Is|Cpo|rOn|r1On|Rcpo with nPc left
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iRon = A.findIndex((x) => kk(x) === kk('r \\On'));
  const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  console.log('positions nPc/Cpo/rOn/r1On/Rc', iN, iC, iRon, iR1, iRc);
  if (iC >= 0 && iRon === iC + 1 && iR1 === iRon + 1 && iRc === iR1 + 1) {
    // insert nPc before Cpo if not there
    if (iN !== iC - 1) {
      // move nPc next to Cpo
      console.log('need move nPc to before Cpo');
    } else {
      const n = [...A];
      n.splice(iC, 3); // remove Cpo,rOn,r1On — keep Rcpo and nPc
      console.log('try fold', just(81, cur, join(n), hyp) ?? 'null');
    }
  }
}
