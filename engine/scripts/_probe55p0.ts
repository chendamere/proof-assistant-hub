/**
 * Design clean then-path for thm55 proof0 without bogus IsCpo duplicate.
 * Pattern from earlier Rcpo induction (nsiin + hyp).
 */
import { just, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);
console.log('hyp', hyp);

function splitItems(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function joinItems(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const fp = fingerprint;

function check(path: string[], hyp: Hyp) {
  console.log('path n=', path.length);
  let fails = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(THM, path[i]!, path[i + 1]!, hyp);
    if (!j) {
      fails++;
      console.log(` FAIL ${i}->${i + 1}`);
      console.log('  L', fp(path[i]!));
      console.log('  R', fp(path[i + 1]!));
    } else {
      console.log(` ${i}->${i + 1}: ${j}`);
    }
  }
  console.log(fails === 0 ? 'OK' : `fails=${fails}`);
  return fails;
}

function bub(L: string, R: string, hyp: Hyp, max = 5000): string[] | null {
  const goal = fp(R).replace(/\s+/g, '');
  type N = { st: string[]; parent: N | null };
  const start = splitItems(L);
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([fp(joinItems(start)).replace(/\s+/g, '')]);
  let exp = 0;
  while (open.length && exp < max) {
    const n = open.shift()!;
    exp++;
    if (fp(joinItems(n.st)).replace(/\s+/g, '') === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(joinItems(p.st));
      return path; // includes L..R
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = fp(joinItems(s)).replace(/\s+/g, '');
      if (seen.has(k)) continue;
      if (!just(THM, joinItems(n.st), joinItems(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  return null;
}

function go(cur: string, next: string, hyp: Hyp, label: string): string {
  const j = just(THM, cur, next, hyp);
  if (!j) {
    // try bubble
    const b = bub(cur, next, hyp);
    if (b && b.length >= 2) {
      console.log(`  bubble ${label} via ${b.length - 2} mids`);
      return next;
    }
    console.log(`  FAIL ${label}`);
    console.log('   L', fp(cur));
    console.log('   R', fp(next));
    throw new Error(label);
  }
  console.log(`  ok ${label}: ${j}`);
  return next;
}

// Proposed clean then path
const S0 = ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';
const path: string[] = [S0];
let cur = S0;

const steps = [
  // reorder to put In Ps after IsCpo, then unfold-ready
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  // unfold Rcpo (i nPu)
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // rearrange so IsCpo is with second Cpo,r On,Rcpo and In Ps adjacent to i On
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // reverse nsiin prep: In Pn next to i On
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // or: from In Pn,i On -> In Ps via reverse: need i On, In Pn -> In Ps, i On
  // fold Rcpo: drop Cpo,r On,i On when adjacent to Rcpo? Actually fold is reverse of unfold:
  // i nPu, Cpo, r On, i On, Rcpo -> i nPu, Rcpo
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
];

// Build incrementally with bubble fills
const target = [
  S0,
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // bubble to nsiin-ready: In Ps adjacent before i On, IsCpo before second Cpo group
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // reverse nsiin: need i On, In Pn -> In Ps, i On  OR In Pn next to i On in right order
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // fold: remove Cpo,r On,i On that came from unfold (the ones after i nPu before IsCpo/Rcpo)
  // After reverse: i nPu, Cpo, r On, In Ps, i On, IsCpo, Rcpo, Cpo, r On
  // fold i nPu,Cpo,r On,i On,Rcpo -> i nPu,Rcpo but IsCpo and In Ps are interleaved
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
];

const full: string[] = [target[0]!];
for (let i = 0; i < target.length - 1; i++) {
  const L = full[full.length - 1]!;
  const R = target[i + 1]!;
  if (fp(L) === fp(R)) continue;
  if (just(THM, L, R, hyp)) {
    full.push(R);
    console.log(`direct ${i}->${i + 1}:`, just(THM, L, R, hyp));
    continue;
  }
  const b = bub(L, R, hyp);
  if (b) {
    console.log(`bubble ${i}->${i + 1} mids=${b.length - 2}`);
    for (const m of b.slice(1)) full.push(m);
    continue;
  }
  // try one-step specials
  console.log(`NEED MANUAL ${i}->${i + 1}`);
  console.log(' L', fp(L));
  console.log(' R', fp(R));
  // diagnose
  break;
}

console.log('\n=== assembled path ===');
check(full, hyp);
for (const s of full) console.log('Rq,', fp(s).replace(/^,/, '').replace(/,$/, ''), '\\\\');
