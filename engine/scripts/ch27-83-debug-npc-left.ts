import { just, fingerprint as fp } from './ch27-lab';

const tests: [string, string, string][] = [
  [
    'is1<->npc WITH IsCpo(i1;r10)',
    ',IsCpo(i_1;r_10),IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_10),i_1 \\nPc r_20,IsCpo(i_1;r_20),',
  ],
  [
    'is1<->npc WITHOUT other',
    ',IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',i_1 \\nPc r_20,IsCpo(i_1;r_20),',
  ],
  [
    'npc left past IsCpo(i1;r10) from right of is1',
    // start: Is(r10), Is(r20), nPc — first need nPc left of Is(r20)
    ',IsCpo(i_1;r_10),i_1 \\nPc r_20,IsCpo(i_1;r_20),',
    ',i_1 \\nPc r_20,IsCpo(i_1;r_10),IsCpo(i_1;r_20),',
  ],
  [
    'full job3 start: move nPc left past IsCpo(i1;r10)',
    ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),',
    ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\nPc r_20,IsCpo(i_1;r_20),IsCpo(j_1;r_20),',
  ],
  [
    'Ps nPc adjacent then 111 — with IsCpo(i1;r10) present',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_10),i_1 \\Ps i_2,i_2 \\nPc r_20,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(83, fp(a), fp(b)));

// Simulate: from after job2, add nPc, bubble nPc left to Ps WITHOUT pre-unfold
import { ensure } from './ch27-lab';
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
// add nPc after is1
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_20');
  console.log('\\nadd', hop(cur, join(B)));
  cur = fp(join(B));
}
// bubble nPc left toward Ps
for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  console.log(`g=${g} Ps@${iPs} nPc@${iNpc} left=${A[iNpc - 1]}`);
  if (iPs + 1 === iNpc || iNpc + 1 === iPs) {
    console.log('ADJACENT');
    break;
  }
  if (iNpc > iPs) {
    const B = A.slice();
    [B[iNpc - 1], B[iNpc]] = [B[iNpc]!, B[iNpc - 1]!];
    const j = hop(cur, join(B));
    console.log('  swap left past', A[iNpc - 1], j);
    if (!j) break;
    cur = fp(join(B));
  } else break;
}
