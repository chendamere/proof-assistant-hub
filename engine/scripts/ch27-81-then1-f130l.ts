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
const L = stepsFor(81, 'then', 1).map(fp)[130]!;
const R = stepsFor(81, 'then', 1).map(fp)[131]!;

function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Critical step: second Pu past Rcpo
t(
  'nPc|Pu|Pu|Rcpo → nPc|Pu|Rcpo|Pu',
  ',i \\nPc r_10,r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'nPc|Pu|Pu|Rcpo|Pc',
  ',i \\nPc r_10,r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'nPc|Pu|Rcpo|Pu fold',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);

// Full path from L
let cur = L;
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

console.log('\n=== full path ===');
console.log('L', split(L).map(kk).join(' | '));

// 1 unfold Is10
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(i, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  if (!go(join(n), '1 unfold')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));

// 2 dup Pu (first Pu after nPc)
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '2 dup Pu')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));

// 3 second Pu past Rcpo
{
  const A = split(cur);
  // find Pu|Rcpo where Pu is the second r_10 Pu
  const idxs = A.map((x, i) => (kk(x) === kk('r_10 \\Pu') ? i : -1)).filter((i) => i >= 0);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('Pu idxs', idxs, 'Rc', iRc);
  // expect ...|Pu|Pu|Rcpo
  if (idxs.length >= 2 && idxs[1]! + 1 === iRc) {
    const n = [...A];
    [n[idxs[1]!], n[iRc]] = [n[iRc], n[idxs[1]!]];
    if (!go(join(n), '3 second Pu past Rcpo')) {
      // try park Pc first
      console.log('trying park Pc before Pu/Rcpo swap');
    }
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// If step 3 failed, park Pc then retry
if (split(cur).filter((x) => kk(x) === kk('r_10 \\Pu')).length === 2) {
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPc === iRc + 1) {
    const n = [...A];
    [n[iRc], n[iPc]] = [n[iPc], n[iRc]];
    go(join(n), '3b Rcpo past Pc (park)');
    console.log('>>', split(cur).map(kk).join(' | '));
  }
  // Now maybe Pu|Pc|Rcpo or Pu|Pu|Pc|Rcpo
  {
    const B = split(cur);
    const idxs = B.map((x, i) => (kk(x) === kk('r_10 \\Pu') ? i : -1)).filter((i) => i >= 0);
    const iRc2 = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iPc2 = B.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    console.log('after park', idxs, 'Rc', iRc2, 'Pc', iPc2);
    // If Pu|Pu|Pc|Rcpo: move both Pus past Pc, then Pu past Rcpo
    if (idxs[1]! + 1 === iPc2 && iPc2 + 1 === iRc2) {
      // second Pu past Pc
      const n = [...B];
      [n[idxs[1]!], n[iPc2]] = [n[iPc2], n[idxs[1]!]];
      if (go(join(n), '3c 2nd Pu past Pc')) {
        console.log('>>', split(cur).map(kk).join(' | '));
        const C = split(cur);
        const idxs2 = C.map((x, i) => (kk(x) === kk('r_10 \\Pu') ? i : -1)).filter((i) => i >= 0);
        const iRc3 = C.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
        // want a Pu adjacent before Rcpo
        if (idxs2.some((i) => i + 1 === iRc3)) {
          const iPu = idxs2.find((i) => i + 1 === iRc3)!;
          const n2 = [...C];
          [n2[iPu], n2[iRc3]] = [n2[iRc3], n2[iPu]];
          go(join(n2), '3d Pu past Rcpo');
        }
      }
    }
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// 4 fold nPc+first Pu → Is
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('fold candidates', iN, iPu, 'contig', iPu === iN + 1);
  if (iN >= 0 && iPu === iN + 1) {
    const n = [...A];
    n.splice(iN, 2, 'IsCpo(i;r_10)');
    go(join(n), '4 fold Is');
  }
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
console.log('R    ', split(R).map(kk).join(' | '));
