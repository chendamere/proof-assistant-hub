import { just, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const L =
  ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_20 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,Cpo(r_1),Cpo(r_2),r_1 \\Pne r_2,';

// minimal
console.log('min', hop(',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_1),', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_10),'));
console.log('min no pu', hop(',r_1 \\Ps r_10,Cpo(r_1),', ',r_1 \\Ps r_10,Cpo(r_10),'));
console.log('adj Cpo Ps', hop(',Cpo(r_1),r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,', ',Cpo(r_10),r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,'));
console.log('Ps Cpo adj', hop(',r_1 \\Ps r_10,Cpo(r_1),r_1 \\Pu,r_10 \\Pu,', ',r_1 \\Ps r_10,Cpo(r_10),r_1 \\Pu,r_10 \\Pu,'));

// Bubble Cpo next to Ps in full L
let cur = L;
{
  const a = split(cur);
  // move Cpo(r1) left toward Ps
  const iC = a.findIndex((x) => kk(x) === 'Cpo(r_1)');
  const iPs = a.findIndex((x) => kk(x) === 'r_1\\Psr_10');
  console.log('Cpo at', iC, 'Ps at', iPs);
  // try place Cpo right after Ps
  const [c] = a.splice(iC, 1);
  a.splice(iPs + 1, 0, c!);
  const mid = join(a);
  console.log('move Cpo after Ps', hop(cur, mid));
}

// gradual bubble Cpo left
cur = L;
for (let g = 0; g < 10; g++) {
  const a = split(cur);
  const iC = a.findIndex((x) => kk(x) === 'Cpo(r_1)');
  const iPs = a.findIndex((x) => kk(x) === 'r_1\\Psr_10');
  if (iC === iPs + 1) break;
  [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
  const n = join(a);
  const j = hop(cur, n);
  console.log('bubble Cpo left', g, j);
  if (!j) break;
  cur = n;
}
{
  const a = split(cur);
  a[a.findIndex((x) => kk(x) === 'Cpo(r_1)')] = 'Cpo(r_10)';
  console.log('f5 after bubble', hop(cur, join(a)), join(a));
}
