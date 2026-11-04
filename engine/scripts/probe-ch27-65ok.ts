import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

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

function step(path: string[], label: string, next: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL', fp(next).slice(0, 80));
  if (!j) throw new Error(label);
  path.push(next);
}

const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];

// mids to step1
step(path, 'm1', ',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),');
step(path, 'm2', ',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),');
step(path, 'm3', ',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),');
step(path, 'm4', ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),');
step(path, 'm5', ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),');

// expand
step(
  path,
  'exp',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);

// move i On left to after In Ps
let cur = path[path.length - 1]!;
function swapToward(atom: string, targetPred: (a: string[], idx: number) => boolean) {
  for (let g = 0; g < 30; g++) {
    const a = split(cur);
    const idx = a.findIndex((x) => kk(x) === kk(atom));
    if (idx < 0) throw new Error('missing ' + atom);
    if (targetPred(a, idx)) return;
    // decide direction: try both neighbors for progress
    // Prefer moving left if On should go left
    if (idx > 0) {
      const nxt = a.slice();
      [nxt[idx - 1], nxt[idx]] = [nxt[idx]!, nxt[idx - 1]!];
      if (hop(cur, join(nxt))) {
        cur = join(nxt);
        path.push(cur);
        console.log('L', atom, fp(cur).slice(0, 90));
        continue;
      }
    }
    if (idx + 1 < a.length) {
      const nxt = a.slice();
      [nxt[idx], nxt[idx + 1]] = [nxt[idx + 1]!, nxt[idx]!];
      if (hop(cur, join(nxt))) {
        cur = join(nxt);
        path.push(cur);
        console.log('R', atom, fp(cur).slice(0, 90));
        continue;
      }
    }
    throw new Error('cannot move ' + atom + ' at ' + fp(cur));
  }
}

swapToward('i \\On', (a, idx) => {
  const iIn = a.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  return idx === iIn + 1;
});

// nsiin
{
  const a = split(cur);
  const iIn = a.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const iOn = a.findIndex((x) => kk(x) === kk('i \\On'));
  console.log('adj check', iIn, iOn);
  a[iIn] = 'i \\On';
  a[iOn] = '\\In \\Pn i';
  step(path, 'nsiin', join(a));
  cur = path[path.length - 1]!;
}

// contract Cpo block (Fam before nPu)
step(
  path,
  'contract',
  // after nsiin: i On, In Pn, IsCpo, Fam, i nPu, Cpo, r On, Rcpo  (hopefully)
  // We'll compute from current
  (() => {
    const a = split(cur);
    // remove Cpo(r), r On - keep i On already placed; remove one r On if duplicate?
    // Actually expand added Cpo, r On, i On - i On already used for nsiin. Still have Cpo, r On before Rcpo.
    const out = a.filter((x) => kk(x) !== kk('Cpo(r)') && kk(x) !== kk('r \\On'));
    // Wait - contract rule removes Cpo, r On, i On together with keeping Rcpo. But i On already moved and used in nsiin.
    // So we may not be able to contract anymore!
    return join(out);
  })()
);

console.log('after attempted contract setup — check actual cur', fp(cur));
console.log(
  'try contract from cur',
  hop(
    cur,
    (() => {
      const a = split(cur).filter((x) => kk(x) !== kk('Cpo(r)') && kk(x) !== kk('r \\On'));
      return join(a);
    })()
  )
);
