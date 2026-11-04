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
const L = steps[130]!;
const R = steps[131]!;

let cur = L;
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
  return go(join(n), `${label} [${kk(A[i]!)}↔${kk(A[i + 1]!)}]`);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();
// 1) add Pu between Is|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '1 add Pu Is|Pu|Rcpo')) process.exit(1);
}
show();

// Probe swaps around Pc
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const trials = [
    iPc - 1, // Rcpo↔Pc
    iPc, // Pc↔Is(r1)
  ];
  for (const i of trials) {
    if (i < 0 || i + 1 >= A.length) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    console.log(
      'probe',
      kk(A[i]!),
      '↔',
      kk(A[i + 1]!),
      just(81, cur, join(n), hyp) ?? 'FAIL'
    );
  }
  // Is(r1) further moves, Cpo past Pc from right, etc.
  // Try moving Is(r1) left past Pc by first moving blockers
}

// Park Is(r1) left past Pc? That's Pc↔Is(r1)
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_1 \\Pc r_10')), '2 Pc past Is(r1)')) {
  // try unfold Is(r1) or move Is(r1) via other means
  console.log('trying park Is(r1) elsewhere / Rcpo past Pc first');
}

// From Is|Pu|Rcpo|Pc: move Rcpo past Pc (worked before without Pu?)
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iRc >= 0 && iPc === iRc + 1) {
    swapAt(iRc, '2b Rcpo past Pc');
  }
}
show();

// After Is|Pu|Pc|Rcpo — we know Pu past Pc works
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPu >= 0 && iPc === iPu + 1) {
    swapAt(iPu, '3 Pu past Pc → Is|Pc|Pu|Rcpo');
  }
}
show();

// Drop Rcpo via getting i Pu? Or park Pc left of Is
// Try: Is past Pc from Is|Pc|Pu|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iIs >= 0 && iPc === iIs + 1) {
    swapAt(iIs, '4 Is past Pc');
  }
}
show();

// Alternative: convert i nPu to i Pu and drop Rcpo
console.log('\n--- i Pu / Rcpo-null probes ---');
{
  const base = cur;
  const A = split(base);
  // replace i nPu with i Pu temporarily for probe
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const withPu = [...A];
  withPu[iN!] = 'i \\Pu';
  console.log(
    'nPu→Pu alone',
    just(81, join(A), join(withPu), hyp) ?? 'FAIL'
  );
  // bubble i Pu next to Rcpo(i;r10) conceptually
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  // From start L with i Pu instead of nPu, can we drop?
  const Lpu = split(L);
  const iN0 = Lpu.findIndex((x) => kk(x) === kk('i \\nPu'));
  Lpu[iN0!] = 'i \\Pu';
  // move i Pu next to Rcpo
  // L: In|iPu|Is(i;r)|iOn|nPcr|Is10|Rcpo10|Pc|...
  // Want ...|iPu|Rcpo10|... for null drop
  t: {
    let s = join(Lpu);
    // swap iPu right toward Rcpo
    for (let k = 0; k < 10; k++) {
      const B = split(s);
      const ip = B.findIndex((x) => kk(x) === kk('i \\Pu'));
      const ir = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      if (ip < 0 || ir < 0) break;
      if (ip + 1 === ir) {
        const drop = [...B];
        drop.splice(ir, 1);
        console.log('null drop with iPu contig', just(81, s, join(drop), hyp) ?? 'FAIL');
        break;
      }
      if (ip < ir) {
        const n = [...B];
        [n[ip], n[ip + 1]] = [n[ip + 1], n[ip]];
        const j = just(81, s, join(n), hyp);
        console.log('iPu past', kk(B[ip + 1]!), j ?? 'FAIL');
        if (!j) break;
        s = join(n);
      }
    }
  }
}

// Can we add i Pu via reverse of something while keeping nPu?
console.log(
  'add i Pu keep nPu at start',
  just(
    81,
    L,
    join(
      (() => {
        const A = split(L);
        const i = A.findIndex((x) => kk(x) === kk('i \\nPu'));
        const n = [...A];
        n.splice(i + 1, 0, 'i \\Pu');
        return n;
      })()
    ),
    hyp
  ) ?? 'FAIL'
);

// Drop Rcpo(i;r10) requiring i Pu created by: IsCpo(i;r) somehow?
// Check if IsCpo(i;r)|i On|... can produce i Pu via unfold
console.log(
  'unfold IsCpo(i;r)',
  just(
    81,
    ',IsCpo(i;r),',
    ',i \\nPc r,i \\Pc r_0,Cpo(r),r \\Pu,r \\On,i \\On,Rcpo(i;r),', // guess
    hyp
  ) ?? 'FAIL'
);
