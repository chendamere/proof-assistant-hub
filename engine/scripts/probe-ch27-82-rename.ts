/**
 * Find how In Ps i -> In Ps i_1 is justified near fail 0 end state.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor, indexFor } from './ch27-lab';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { theorems } from '../../src/data/theorems';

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

const L =
  ',\\In \\Ps i,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,i_1 \\nPu,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
const R =
  ',\\In \\Ps i_1,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,i_1 \\nPu,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';

console.log('direct rename', just(thm, L, R, hyp));

// Search theorems mentioning In Ps rename
for (const t of theorems) {
  if (!/\\In\s+\\Ps/.test(t.leftSide + t.rightSide)) continue;
  const same =
    t.leftSide.replace(/\\In\s+\\Ps\s+\w+/, 'IN') ===
    t.rightSide.replace(/\\In\s+\\Ps\s+\w+/, 'IN');
  const lIn = t.leftSide.match(/\\In\s+\\Ps\s+(\w+)/);
  const rIn = t.rightSide.match(/\\In\s+\\Ps\s+(\w+)/);
  if (lIn && rIn && lIn[1] !== rIn[1]) {
    console.log('RENAME RULE', t.id, t.leftSide, '=>', t.rightSide);
  }
}

// Try mid: add i On / use nsiin
const candidates = [
  // via In Pn
  L.replace('\\In \\Ps i', '\\In \\Pn i'),
  L.replace('\\In \\Ps i', '\\In \\Pn i_1'),
  L.replace('\\In \\Ps i', '\\In \\Ps i_1'),
  // with i On after In
  join(['\\In \\Ps i', 'i \\On', ...split(L).slice(1)]),
  join(['\\In \\Ps i_1', 'i_1 \\On', ...split(L).slice(1)]),
  join(['\\In \\Pn i', 'i \\On', ...split(L).slice(1)]),
  join(['\\In \\Pn i_1', 'i_1 \\On', ...split(L).slice(1)]),
];

for (const c of candidates) {
  const a = just(thm, L, c, hyp);
  const b = just(thm, c, R, hyp);
  if (a || b) console.log('cand', a ?? '-', b ?? '-', fp(c).slice(0, 80));
}

// BFS one-atom / rename In for short path
type St = { e: string; path: string[] };
const seen = new Set<string>([fp(L)]);
const q: St[] = [{ e: L, path: [] }];
let found: string[] | null = null;
const deadline = Date.now() + 20000;

while (q.length && Date.now() < deadline) {
  const { e, path } = q.shift()!;
  if (fp(e) === fp(R)) {
    found = path;
    break;
  }
  if (path.length >= 6) continue;
  const A = split(e);
  // adjacent swaps
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = join(n);
    if (seen.has(fp(next))) continue;
    if (!just(thm, e, next, hyp)) continue;
    seen.add(fp(next));
    q.push({ e: next, path: [...path, fp(next)] });
  }
  // rename In Ps token variants
  for (const v of ['i', 'i_1', 'i_2']) {
    const n = A.slice();
    const i = n.findIndex((x) => /\\In\s+\\Ps/.test(x));
    if (i < 0) continue;
    n[i] = `\\In \\Ps ${v}`;
    const next = join(n);
    if (seen.has(fp(next))) continue;
    if (!just(thm, e, next, hyp)) continue;
    seen.add(fp(next));
    q.push({ e: next, path: [...path, fp(next)] });
  }
  // Ps <-> Pn
  {
    const n = A.slice();
    const i = n.findIndex((x) => /\\In\s+\\P[sn]/.test(x));
    if (i >= 0) {
      n[i] = n[i]!.includes('\\Ps')
        ? n[i]!.replace('\\Ps', '\\Pn')
        : n[i]!.replace('\\Pn', '\\Ps');
      const next = join(n);
      if (!seen.has(fp(next)) && just(thm, e, next, hyp)) {
        seen.add(fp(next));
        q.push({ e: next, path: [...path, fp(next)] });
      }
    }
  }
  // add/drop i On or i_1 On near In
  for (const tok of ['i \\On', 'i_1 \\On']) {
    const n = A.slice();
    const i = n.findIndex((x) => /\\In/.test(x));
    n.splice(i + 1, 0, tok);
    const next = join(n);
    if (!seen.has(fp(next)) && just(thm, e, next, hyp)) {
      seen.add(fp(next));
      q.push({ e: next, path: [...path, fp(next)] });
    }
  }
  for (const tok of ['i \\On', 'i_1 \\On']) {
    const i = A.findIndex((x) => kk(x) === kk(tok));
    if (i < 0) continue;
    const n = A.slice();
    n.splice(i, 1);
    const next = join(n);
    if (!seen.has(fp(next)) && just(thm, e, next, hyp)) {
      seen.add(fp(next));
      q.push({ e: next, path: [...path, fp(next)] });
    }
  }
}
console.log('BFS seen', seen.size, 'found', found?.length ?? null);
if (found) found.forEach((x, i) => console.log(i, x.slice(0, 100)));

// Also: maybe rename earlier while nPu still left of IsCpo?
const early =
  ',i_1 \\nPu,IsCpo(i_1;r_10),\\In \\Ps i,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
const earlyR =
  ',i_1 \\nPu,IsCpo(i_1;r_10),\\In \\Ps i_1,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
console.log('early rename with IsCpo adjacent', just(thm, early, earlyR, hyp));

// When IsCpo(i_1) is LEFT of In Ps i - does rcpo-13 force rename?
const mid1 =
  ',IsCpo(i_1;r_10),\\In \\Ps i,i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
const mid2 =
  ',\\In \\Ps i_1,IsCpo(i_1;r_10),i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
console.log('rcpo-13 style rename hop', just(thm, mid1, mid2, hyp));

const mid3 =
  ',\\In \\Ps i,IsCpo(i_1;r_10),i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
console.log('In,IsCpo -> In_i1,IsCpo', just(thm, mid3, mid2, hyp));
