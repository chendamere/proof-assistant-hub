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

const stuck = fp(
  ',i_1 \\nPc r_10,r_10 \\Pu,i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// soft drop one Rcpo
{
  const A = split(stuck);
  const i = A.findIndex((x) => x.startsWith('Rcpo'));
  const B = A.slice();
  B.splice(i, 1);
  console.log('drop one Rcpo', hop(stuck, join(B)), A[i]);
}
// soft drop all Rcpos
{
  const A = split(stuck).filter((x) => !x.startsWith('Rcpo'));
  console.log('drop all Rcpo', hop(stuck, join(A)));
}
// soft drop Rcpo adjacent to matching IsCpo?
{
  const A = split(stuck);
  // move Rcpo(i1;r10) next to something then drop
  console.log(
    'null Rcpo alone',
    hop(fp(',Rcpo(i_1;r_10),'), fp(','))
  );
  console.log(
    'IsCpo+Rcpo -> IsCpo',
    hop(fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),'))
  );
  console.log(
    'Rcpo+IsCpo -> IsCpo',
    hop(fp(',Rcpo(i_1;r_10),IsCpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),'))
  );
  console.log(
    'Rcpo+nPc -> nPc',
    hop(fp(',Rcpo(i_1;r_10),i_1 \\nPc r_10,'), fp(',i_1 \\nPc r_10,'))
  );
  console.log(
    'nPc+Rcpo -> nPc',
    hop(fp(',i_1 \\nPc r_10,Rcpo(i_1;r_10),'), fp(',i_1 \\nPc r_10,'))
  );
  console.log(
    'IsCpo+Pu? Rcpo~empty with Pu',
    hop(fp(',Rcpo(i_1;r_10),r_10 \\Pu,'), fp(',r_10 \\Pu,'))
  );
}

// Without Rcpos: does is1<->npc work?
const noRcpo = fp(
  ',i_1 \\nPc r_10,r_10 \\Pu,i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,'
);
{
  const A = split(noRcpo);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const B = A.slice();
  [B[iIs], B[iNpc]] = [B[iNpc]!, B[iIs]!];
  console.log('noRcpo is1<->npc', hop(noRcpo, join(B)));
  const C = A.slice();
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  [C[iPs], C[iIs]] = [C[iIs]!, C[iPs]!];
  console.log('noRcpo Ps<->is1', hop(noRcpo, join(C)));
}

// Minimal: Ps, Is, nPc + one Rcpo vs none
console.log(
  'min Ps-Is swap no Rcpo',
  hop(fp(',i_1 \\Ps i_2,IsCpo(i_1;r_20),'), fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,'))
);
console.log(
  'min Ps-Is swap WITH Rcpo',
  hop(
    fp(',i_1 \\Ps i_2,IsCpo(i_1;r_20),Rcpo(i_1;r_10),'),
    fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,Rcpo(i_1;r_10),')
  )
);
console.log(
  'min is-npc WITH Rcpo',
  hop(
    fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,Rcpo(i_1;r_10),'),
    fp(',i_1 \\nPc r_20,IsCpo(i_1;r_20),Rcpo(i_1;r_10),')
  )
);
console.log(
  'min is-npc WITH matching Rcpo(i1;r20)',
  hop(
    fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,Rcpo(i_1;r_20),'),
    fp(',i_1 \\nPc r_20,IsCpo(i_1;r_20),Rcpo(i_1;r_20),')
  )
);

// What blocks is1<->npc in clean2? Binary search remove items
const base = [
  'IsCpo(i_1;r_10)',
  'IsCpo(i_2;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'i_1 \\Ps i_2',
  'IsCpo(i_1;r_20)',
  'i_1 \\nPc r_20',
  'IsCpo(j_1;r_20)',
  'r_10 \\nPc r_20',
  'j_1 \\Ps j_2',
  'r_1 \\Ps r_10',
  'r_2 \\Ps r_20',
  'Rcpo(i_1;r_10)',
  'Rcpo(j_1;r_10)',
  'Rcpo(i_2;r_20)',
  'Rcpo(j_2;r_20)',
];
function testSwap(items: string[]) {
  const a = fp(join(items));
  const iIs = items.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const iNpc = items.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  if (iIs < 0 || iNpc < 0 || Math.abs(iIs - iNpc) !== 1) return 'bad pos';
  const B = items.slice();
  [B[iIs], B[iNpc]] = [B[iNpc]!, B[iIs]!];
  return hop(a, join(B)) ? 'OK' : 'null';
}
console.log('\\nfull is1<->npc', testSwap(base));
for (let i = 0; i < base.length; i++) {
  if (kk(base[i]!) === kk('IsCpo(i_1;r_20)') || kk(base[i]!) === kk('i_1 \\nPc r_20')) continue;
  const sub = base.filter((_, j) => j !== i);
  // keep adjacency of is/npc
  const iIs = sub.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const iNpc = sub.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  if (Math.abs(iIs - iNpc) !== 1) continue;
  const r = testSwap(sub);
  if (r === 'OK') console.log('removing enables:', base[i]);
}
// Remove all Rcpo
{
  const sub = base.filter((x) => !x.startsWith('Rcpo'));
  console.log('no Rcpos', testSwap(sub));
}
// Remove all IsCpo except target
{
  const sub = base.filter(
    (x) =>
      !x.startsWith('IsCpo') ||
      kk(x) === kk('IsCpo(i_1;r_20)')
  );
  console.log('only target IsCpo', testSwap(sub));
}
