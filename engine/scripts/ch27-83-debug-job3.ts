import { just, fingerprint as fp, ensure } from './ch27-lab';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

let cur = fp(
  ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

let A = split(cur);
let i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
let B = A.slice();
B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
console.log('unfold i1 r10', hop(cur, join(B)));
cur = fp(join(B));

A = split(cur);
i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
B = A.slice();
B.splice(i + 1, 0, 'i_1 \\nPc r_20');
console.log('add nPc20', hop(cur, join(B)), 'idx', i);
if (!hop(cur, join(B))) {
  console.log('items', split(cur).map((x, idx) => idx + ':' + x).join('\n'));
  process.exit(1);
}
cur = fp(join(B));
console.log(split(cur).map((x, idx) => idx + ':' + x).join('\n'));

const ps = 'i_1 \\Ps i_2',
  npc = 'i_1 \\nPc r_20';
for (let g = 0; g < 25; g++) {
  A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk(ps));
  const iNpc = A.findIndex((x) => kk(x) === kk(npc));
  console.log(`g=${g} Ps@${iPs} nPc@${iNpc} L=${A[iPs - 1]} R=${A[iPs + 1]}`);
  if (iPs + 1 === iNpc) {
    console.log('READY');
    break;
  }
  if (iNpc + 1 === iPs) {
    B = A.slice();
    [B[iNpc], B[iPs]] = [B[iPs]!, B[iNpc]!];
    console.log('swap nPc-Ps', hop(cur, join(B)));
    cur = fp(join(B));
    break;
  }
  const si = iPs > iNpc ? iPs - 1 : iPs;
  B = A.slice();
  [B[si], B[si + 1]] = [B[si + 1]!, B[si]!];
  const j = hop(cur, join(B));
  console.log(`swap ${si} ${A[si]} <-> ${A[si + 1]}`, j ?? 'FAIL');
  if (j) {
    cur = fp(join(B));
    continue;
  }
  const bi = iPs > iNpc ? iPs - 1 : iPs + 1;
  const m = A[bi]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  console.log('block', A[bi], 'isIsCpo', !!m);
  if (m) {
    B = A.slice();
    B.splice(bi, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
    const ju = hop(cur, join(B));
    console.log('unfold block', ju ?? 'FAIL');
    if (!ju) break;
    cur = fp(join(B));
  } else break;
}
