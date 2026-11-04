/**
 * Can soft theorems introduce IsCpo? Also probe fold def-IsCpo and rcpo-5.
 */
import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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

const L = fp(stepsFor(83, 'flat')[0]!);

// Soft reverse rcpo-1: add IsCpo by "absorbing" nothing? Or replace nPc?
// Try: insert i1 nPc r10, r10 Pu then fold
console.log('=== fold def ===');
{
  const A = split(L);
  for (let pos = 0; pos <= A.length; pos++) {
    const n = A.slice();
    n.splice(pos, 0, 'i_1 \\nPc r_10', 'r_10 \\Pu');
    const mid = join(n);
    const j = hop(L, mid);
    if (j) {
      console.log('add nPc+Pu at', pos, j);
      const n2 = A.slice();
      n2.splice(pos, 0, 'IsCpo(i_1;r_10)');
      console.log('  fold', hop(mid, join(n2)));
      break;
    }
  }
}

// Soft: IsCpo ~ i nPc  means we could go FROM IsCpo TO nPc (drop), reverse would ADD IsCpo from nPc alone?
console.log('=== soft reverse: nPc -> IsCpo ===');
{
  const A = split(L);
  // replace nothing — add IsCpo where we invent i1 nPc r10 first via soft from empty?
  // Try add only i1 nPc r10
  for (let pos = 0; pos <= A.length; pos++) {
    const n = A.slice();
    n.splice(pos, 0, 'i_1 \\nPc r_10');
    const j = hop(L, join(n));
    if (j) console.log('add i1 nPc r10 at', pos, j);
  }
  for (let pos = 0; pos <= A.length; pos++) {
    const n = A.slice();
    n.splice(pos, 0, 'r_10 \\Pu');
    const j = hop(L, join(n));
    if (j) console.log('add r10 Pu at', pos, j);
  }
}

// Soft rcpo-4: IsCpo ~ IsCpo (identity soft) — useless
// What about: from Rcpo alone soft to something?
console.log('=== Rcpo soft drops/repl ===');
{
  const A = split(L);
  const idx = A.findIndex((x) => x.startsWith('Rcpo(i_1'));
  // rcpo-52 reverse: IsCpo ~ IsCpo,Rcpo  — would ADD Rcpo when IsCpo present
  // forward rcpo-52: IsCpo,Rcpo ~ IsCpo — DROP Rcpo
  // We need the reverse of something that produces IsCpo from Rcpo

  // Try replace Rcpo with IsCpo (soft?)
  const B = A.slice();
  B[idx] = 'IsCpo(i_1;r_10)';
  console.log('Rcpo->IsCpo', hop(L, join(B)));

  // Replace Rcpo with IsCpo,Rcpo (add IsCpo beside)
  const C = A.slice();
  C.splice(idx, 0, 'IsCpo(i_1;r_10)');
  console.log('add IsCpo before Rcpo', hop(L, join(C)));
  console.log('rule id?', hop(L, join(C)));
}

// Look at prior theorems that conclude IsCpo from Rcpo-like premises
// Maybe thm 80/81/82 produce IsCpo as lemma applied wholesale?
console.log('=== apply whole prior thm shapes ===');
// From L (= 4 Rcpo + Ps + nPc), can we jump to R of thm that adds IsCpos?
const candidates = [
  // statement-like with 4 IsCpo
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),',
];
for (const c of candidates) {
  console.log('L->cand', hop(L, fp(c)));
}

// Check: does just() accept soft ~ rules at all for mid hops?
console.log('=== soft rule acceptance ===');
{
  // IsCpo ~ i nPc  (rcpo-1): from IsCpo alone to nPc
  const a = fp(',IsCpo(i_1;r_10),');
  const b = fp(',i_1 \\nPc r_10,');
  console.log('IsCpo -> nPc (soft)', just(83, a, b));
  console.log('nPc -> IsCpo (soft rev)', just(83, b, a));
  // with context
  const a2 = fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),');
  const b2 = fp(',i_1 \\nPc r_10,Rcpo(i_1;r_10),');
  console.log('ctx IsCpo->nPc', just(83, a2, b2));
  console.log('ctx nPc->IsCpo', just(83, b2, a2));
  // def fold
  const a3 = fp(',i_1 \\nPc r_10,r_10 \\Pu,');
  const b3 = fp(',IsCpo(i_1;r_10),');
  console.log('def fold', just(83, a3, b3));
  console.log('def unfold', just(83, b3, a3));
}

// rcpo-5: IsCpo(i), j nPc r -> IsCpo(i), IsCpo(j)
console.log('=== rcpo-5 ===');
{
  const a = fp(',IsCpo(i_1;r_10),i_2 \\nPc r_10,');
  const b = fp(',IsCpo(i_1;r_10),IsCpo(i_2;r_10),');
  console.log('rcpo-5', just(83, a, b));
}
