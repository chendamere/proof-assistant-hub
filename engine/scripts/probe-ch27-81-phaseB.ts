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

const thm = 81;
const hyp = hypFor(thm, 0);
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log(' ', split(cur).map(kk).join(' | '));
  return true;
}

// Bubble rOn and r1On right past Pc
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  // move first On after IsCpo right
  let iOn = -1;
  for (let j = iIs + 1; j < iPc; j++) {
    if (/\\On/.test(A[j]!)) {
      iOn = j;
      break;
    }
  }
  if (iOn < 0) break;
  const n = A.slice();
  [n[iOn], n[iOn + 1]] = [n[iOn + 1]!, n[iOn]!];
  if (!go(join(n), `On right past ${kk(A[iOn + 1]!)}`)) break;
}
// IsCpo past Pc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  console.log('IsCpo next', kk(A[iIs + 1]!));
  const n = A.slice();
  [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
  go(join(n), 'IsCpo past next');
}
// Cpo past Pc if adjacent
{
  const A = split(cur);
  const iCpo = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log('Cpo next', kk(A[iCpo + 1]!));
  const n = A.slice();
  [n[iCpo], n[iCpo + 1]] = [n[iCpo + 1]!, n[iCpo]!];
  go(join(n), 'Cpo past next');
}
console.log('swaps:');
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
