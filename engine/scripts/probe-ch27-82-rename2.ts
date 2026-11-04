/**
 * Rename via next-order-10: need i Ps i_1 next to In Ps i.
 * Also try starting TeX with In Ps i_1 already (just fix first atom).
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor, checkPath } from './ch27-lab';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then');

// What if step0 already has In Ps i_1?
const L0fix = steps[0]!.replace('\\In \\Ps i,', '\\In \\Ps i_1,');
console.log('step0 with i_1 already -> step1', just(thm, L0fix, steps[1]!, hyp));

// Gradual path ending with In Ps i_1 from the start
let cur = L0fix;
const R = steps[1]!;
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

const path = [
  ',i_1 \\nPu,IsCpo(i_1;r_10),\\In \\Ps i_1,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',IsCpo(i_1;r_10),i_1 \\nPu,\\In \\Ps i_1,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',IsCpo(i_1;r_10),\\In \\Ps i_1,i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',\\In \\Ps i_1,IsCpo(i_1;r_10),i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
];
for (const p of path) {
  if (!go(p, 'g')) break;
}
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
    if (i < 0 || i + 1 >= A.length || /^Rcpo/.test(A[i + 1]!)) break;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `bub ${kk(A[i + 1]!)}`)) break;
  }
}
console.log('match?', fp(cur) === fp(R));

// Try rename via next-order-10 from original L with added i Ps i_1
cur = steps[0]!;
{
  const A = split(cur);
  // add i Ps i_1 after In
  const i = A.findIndex((x) => /\\In/.test(x));
  const n = A.slice();
  n.splice(i, 0, 'i \\Ps i_1'); // before In so rule matches i Ps j, In Ps i with j=i_1? 
  // rule: i Ps j, In Ps i -> In Ps j. So need i Ps i_1, In Ps i
  console.log('add i Ps i_1', just(thm, cur, join(n), hyp));
}
{
  // After gradual with In Ps i, add i Ps i_1
  cur =
    ',\\In \\Ps i,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,i_1 \\nPu,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
  const A = split(cur);
  const n = A.slice();
  n.splice(0, 0, 'i \\Ps i_1');
  const mid = join(n);
  console.log('add Ps', just(thm, cur, mid, hyp));
  // even if add fails, check rename when Ps present
  const renamed = join(['i \\Ps i_1', '\\In \\Ps i_1', ...A.slice(1)]);
  console.log('rename with Ps present', just(thm, mid, renamed, hyp));
  // How to ADD i Ps i_1? via connectivity-196 reverse from Pc? need Pu's
}

// Check: maybe i and i_1 are related by existing tokens - i_1 nPu could relate?
// Look at rules that produce Ps from nPu or similar
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (t.pos && false) {
  }
  const id = t.id;
  if (!/next-order-induction-1[0-5]|nsiin|create-copy|ops/.test(id)) continue;
  if (/\\Ps/.test(t.leftSide + t.rightSide) && /\\In/.test(t.leftSide + t.rightSide)) {
    console.log(id, t.leftSide.slice(0, 70), '=>', t.rightSide.slice(0, 70));
  }
}
