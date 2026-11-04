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

// Clean version of the stuck state — fold i2 back, keep i1;r10 unfolded
const clean = fp(
  ',i_1 \\nPc r_10,r_10 \\Pu,IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const A = split(clean);
const B = A.slice();
[B[6], B[7]] = [B[7]!, B[6]!]; // wait indices: Ps, Is, nPc
// find
const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
console.log('clean positions', iPs, iIs, iNpc);
const C = A.slice();
[C[iIs], C[iNpc]] = [C[iNpc]!, C[iIs]!];
console.log('clean is1<->npc', just(83, clean, join(C)));
console.log('clean Ps<->is1', just(83, clean, (() => { const D=A.slice(); [D[iPs],D[iIs]]=[D[iIs]!,D[iPs]!]; return join(D); })()));

// Even cleaner: fold i1;r10 too  
const clean2 = fp(
  ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const A2 = split(clean2);
const iPs2 = A2.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
const iIs2 = A2.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
const iNpc2 = A2.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
console.log('clean2 positions', iPs2, iIs2, iNpc2);
const C2 = A2.slice();
[C2[iIs2], C2[iNpc2]] = [C2[iNpc2]!, C2[iIs2]!];
console.log('clean2 is1<->npc', just(83, clean2, join(C2)));
const D2 = A2.slice();
[D2[iPs2], D2[iIs2]] = [D2[iIs2]!, D2[iPs2]!];
console.log('clean2 Ps<->is1', just(83, clean2, join(D2)));

// Without any other IsCpo(i1;r10) — only r20
const clean3 = fp(
  ',IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const A3 = split(clean3);
const iPs3 = A3.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
const iIs3 = A3.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
const D3 = A3.slice();
[D3[iPs3], D3[iIs3]] = [D3[iIs3]!, D3[iPs3]!];
console.log('clean3 Ps<->is1 (no IsCpo i1 r10)', just(83, clean3, join(D3)));
