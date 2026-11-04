import { just, hypFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};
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
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok);
  return i;
}

const L =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\nPc r_1,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';
const R =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';

let cur = L;
function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// Bubble r2 nPc r1 next to r2 Pc r20
{
  let guard = 0;
  while (guard++ < 10) {
    const a = split(cur);
    const iNpc = find(a, 'r_2 \\nPc r_1');
    const iPc = find(a, 'r_2 \\Pc r_20');
    if (Math.abs(iNpc - iPc) === 1) break;
    if (iNpc < iPc) {
      [a[iNpc], a[iNpc + 1]] = [a[iNpc + 1]!, a[iNpc]!];
      go(join(a), `bubble nPc toward Pc ${guard}`);
    } else {
      [a[iNpc - 1], a[iNpc]] = [a[iNpc]!, a[iNpc - 1]!];
      go(join(a), `bubble nPc toward Pc ${guard}`);
    }
  }
}
// 108rev: r2 Pc r20, r2 nPc r1 => r2 Pc r20, r20 nPc r1
{
  const a = split(cur);
  a[find(a, 'r_2 \\nPc r_1')] = 'r_20 \\nPc r_1';
  go(join(a), '108rev r2');
}
// Sym: r20 nPc r1 => r1 nPc r20
{
  const a = split(cur);
  a[find(a, 'r_20 \\nPc r_1')] = 'r_1 \\nPc r_20';
  go(join(a), 'sym to r1 nPc r20');
}
// Now drop r1 nPc r20 via 194 add nPs then... or convert with 108 again?
// Actually we want to ELIMINATE it. Reverse of how we created it from r1 nPc r20 originally - we're back to having r1 nPc r20!
// Wrong direction for drop.

console.log('stuck approach — try other direction');
