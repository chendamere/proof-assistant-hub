/** Build verified paths for thm55 proof 2 (base+then). */
import { just, hypFor, fingerprint, ensure, Hyp, stepsFor } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 2);
const fp = fingerprint;

function split(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let d = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') d++;
    if (c === '}' || c === ')') d--;
    if (c === ',' && d === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

function bub(L: string, R: string, hyp: Hyp, max = 5000): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (just(THM, L, R, hyp)) return [];
  type N = { st: string[]; parent: N | null };
  const start = split(L);
  const goal = kk(join(split(R)));
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([kk(join(start))]);
  let exp = 0;
  while (open.length && exp < max) {
    const n = open.shift()!;
    exp++;
    if (kk(join(n.st)) === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(join(p.st));
      return path.slice(1, -1);
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = kk(join(s));
      if (seen.has(k)) continue;
      if (!just(THM, join(n.st), join(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  return null;
}

function check(path: string[], hyp: Hyp, lab: string) {
  let f = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(THM, path[i]!, path[i + 1]!, hyp);
    if (!j) {
      f++;
      console.log(`FAIL ${lab} ${i}`, fp(path[i]!), '=>', fp(path[i + 1]!));
    }
  }
  console.log(lab, f === 0 ? 'OK n=' + path.length : 'fails=' + f);
  return f;
}

// ---- BASE ----
const basePath = [
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\Pu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // drop Rcpo(i) under i Pu
  ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),',
  // IsCpo => i nPc r
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),',
];
// bubble to: IsCpo, IsCpo(j), i nPc, i Pu, Rcpo(j)
{
  const L = basePath[basePath.length - 1]!;
  const R = ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),';
  const m = bub(L, R, null);
  if (m) {
    console.log('base bub1 mids', m.length);
    for (const x of m) basePath.push(x);
  } else console.log('base bub1 FAIL');
  basePath.push(R);
}
basePath.push(
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,Rcpo(j;r),i \\Pu,',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,Rcpo(j;r),i \\Pu,Rcpo(i;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),Rcpo(i;r),'
);
{
  const L = basePath[basePath.length - 1]!;
  const R = ',i \\Pu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),';
  const m = bub(L, R, null);
  if (m) {
    console.log('base bub2 mids', m.length);
    for (const x of m) basePath.push(x);
  } else console.log('base bub2 FAIL');
  basePath.push(R);
}
basePath.push(',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),');

check(basePath, null, 'BASE');

// ---- THEN: adapt p0 pattern with IsCpo(j), Rcpo(j) payload ----
const payload = 'IsCpo(j;r),Rcpo(j;r)'; // kept near end often
const thenPath = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  // unfold
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
];

// Continue like p0: move Cu past iOn, rearrange for nsiin+hyp on IsCpo(i)+Cpo+Rcpo(i)
// Goal before nsiin: i nPu, Cpo, r On, InPs, i On, IsCpo(i), Cpo? wait hyp for p2:
console.log('hyp2', hyp);

// hyp: InPn, IsCpo(i), IsCpo(j), Rcpo(i), Rcpo(j) -> InPn, IsCpo(i), IsCpo(j), Rcpo(j), Rcpo(i)
// So hyp only swaps the two Rcpo! No Cpo involved in hyp!
// Unfold still needed? Looking at original then - they unfold and use Cpo somehow...
// Actually looking at original fails, they unfold then rearrange for nsiin, apply hyp on Rcpo swap.

// Simpler then path for p2:
// start -> unfold -> get InPs next to i On -> nsiin -> hyp (swap Rcpos) -> rev nsiin -> fold -> done

const then2 = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
  // rearrange to: i nPu, Cpo, r On, InPs, i On, IsCpo(i), IsCpo(j), Rcpo(i), Rcpo(j)
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];

// Fill gaps with bubbles
const thenFull: string[] = [then2[0]!];
for (let i = 0; i < then2.length - 1; i++) {
  const L = thenFull[thenFull.length - 1]!;
  const R = then2[i + 1]!;
  if (fp(L) === fp(R)) continue;
  if (just(THM, L, R, hyp)) {
    thenFull.push(R);
    continue;
  }
  const m = bub(L, R, hyp, 8000);
  if (!m) {
    console.log('THEN gap', i, fp(L), '=>', fp(R));
    thenFull.push(R);
    continue;
  }
  console.log('THEN bub', i, 'mids', m.length);
  for (const x of m) thenFull.push(x);
  thenFull.push(R);
}
check(thenFull, hyp, 'THEN');

console.log('\n--- BASE TEX ---');
for (const s of basePath) console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
console.log('\n--- THEN TEX ---');
for (const s of thenFull) console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
