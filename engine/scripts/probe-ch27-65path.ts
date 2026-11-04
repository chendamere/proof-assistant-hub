/**
 * Build a justified then-path for thm 65 that uses hyp to move Fam.
 */
import { just, hypFor, stepsFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

const hyp = hypFor(65)!;
console.log('hyp', hyp);

function split(expr: string): string[] {
  const items: string[] = [];
  let depth = 0,
    start = 0;
  const s = ensure(expr);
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
const kk = (s: string) => s.replace(/\s+/g, '');

function hop(a: string, b: string) {
  return just(65, a, b, hyp);
}

function must(a: string, b: string, label: string) {
  const j = hop(a, b);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', fp(a));
    console.log('  R', fp(b));
    throw new Error('fail ' + label);
  }
  return b;
}

// Start from beginning of then
const steps0 = stepsFor(65, 'then');
console.log('current then n', steps0.length);

// Proposed full path:
const path: string[] = [];
let cur = steps0[0]!;
path.push(cur);

// 0->1 mids from BFS (move i nPu rightward past In/IsCpo toward before Fam... actually goal of step1)
const mids01 = [
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),',
  ',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),',
  ',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
];
for (const m of mids01) {
  cur = must(cur, m, '01mid');
  path.push(cur);
}
cur = must(cur, steps0[1]!, '01end'); // In Ps, IsCpo, Fam, i nPu, Rcpo
path.push(cur);

// expand Rcpo (same as current step 1->2)
cur = must(
  cur,
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  'expand'
);
path.push(cur);

// NEW: reorder toward In Pn while KEEP Fam before Rcpo
// Target before hyp: i nPu, Cpo, r On, i On, In Pn, IsCpo, Fam, Rcpo

// First get i On next to In Ps for nsiin, with Fam still before Rcpo
// Current: In Ps, IsCpo, Fam, i nPu, Cpo, r On, i On, Rcpo

function bubbleSwap(from: string, toIdx: (a: string[]) => boolean, max = 40): void {
  for (let g = 0; g < max; g++) {
    const a = split(cur);
    if (toIdx(a)) return;
    // find any justified adjacent swap that reduces heuristic toward goal template
    const goal = [
      'i \\nPu',
      'Cpo(r)',
      'r \\On',
      'i \\On',
      '\\In \\Pn i',
      'IsCpo(i;r)',
      '&Fam(r)',
      'Rcpo(i;r)',
    ];
    // if still have In Ps, treat as In Pn for ordering purposes after rewrite
    const used = new Array(goal.length).fill(false);
    const targetPos: number[] = [];
    for (const x of a) {
      let key = kk(x);
      if (key === kk('\\In \\Ps i')) key = kk('\\In \\Pn i');
      let f = -1;
      for (let j = 0; j < goal.length; j++)
        if (!used[j] && kk(goal[j]!) === key) {
          f = j;
          break;
        }
      if (f < 0) {
        targetPos.push(999);
        continue;
      }
      used[f] = true;
      targetPos.push(f);
    }
    let moved = false;
    for (let i = 0; i + 1 < a.length; i++) {
      if (targetPos[i]! <= targetPos[i + 1]!) continue;
      const nxt = a.slice();
      [nxt[i], nxt[i + 1]] = [nxt[i + 1]!, nxt[i]!];
      if (!hop(cur, join(nxt))) continue;
      cur = join(nxt);
      path.push(cur);
      console.log('bubble', fp(cur));
      moved = true;
      break;
    }
    if (!moved) {
      // try nsiin rewrite if In Ps, On adjacent
      const iIn = a.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
      const iOn = a.findIndex((x) => kk(x) === kk('i \\On'));
      if (iIn >= 0 && iOn === iIn + 1) {
        const nxt = a.slice();
        nxt[iIn] = 'i \\On';
        nxt[iOn] = '\\In \\Pn i';
        if (hop(cur, join(nxt))) {
          cur = join(nxt);
          path.push(cur);
          console.log('nsiin', fp(cur));
          continue;
        }
      }
      console.log('stuck at', fp(cur));
      return;
    }
  }
}

bubbleSwap(cur, (a) => fp(join(a)) === fp(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'));

console.log('pre-hyp', fp(cur));
console.log(
  'want',
  fp(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')
);

// Apply hyp
const afterHyp = ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),';
if (fp(cur) === fp(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')) {
  cur = must(cur, afterHyp, 'hyp');
  path.push(cur);
}

// Convert back toward final: i nPu, In Ps, IsCpo, Rcpo, Fam
const final = steps0[steps0.length - 1]!;
console.log('final', fp(final));

// Reverse nsiin and reorder/contract
bubbleSwap(cur, (a) => fp(join(a)) === fp(final), 60);
console.log('end', fp(cur), 'match', fp(cur) === fp(final));

console.log('\n=== FULL PATH check ===');
let ok = true;
for (let i = 0; i < path.length - 1; i++) {
  const j = hop(path[i]!, path[i + 1]!);
  if (!j) {
    console.log('BREAK', i, fp(path[i]!), fp(path[i + 1]!));
    ok = false;
    break;
  }
}
console.log(ok ? `OK path n=${path.length}` : 'FAIL');
if (ok) {
  import('fs').then((fs) => {
    fs.writeFileSync('out/ch27-65-then-newpath.json', JSON.stringify(path.map(fp), null, 2));
  });
}
