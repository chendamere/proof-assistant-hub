import { just, ensure, stepsFor, hypFor, fingerprint as fp } from './ch27-lab';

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
const hyp = hypFor(80, 0);
function hop(a: string, b: string) {
  return just(80, a, b, hyp);
}
function show(lab: string, a: string, b: string) {
  const j = hop(a, b);
  console.log(lab, j ?? 'FAIL');
  return !!j;
}

const steps = stepsFor(80, 'then', 0);
const L = steps[7]!,
  R = steps[8]!;
let cur = L;

// drop standalone r1 nPc (keep IsCpo)
{
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'r_1\\nPcr');
  a.splice(i, 1);
  if (!show('drop nPc', cur, join(a))) process.exit(1);
  cur = join(a);
}
// unfold IsCpo
{
  const a = split(cur);
  const i = a.findIndex((x) => /^IsCpo\(/.test(x));
  a.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!show('unfold', cur, join(a))) process.exit(1);
  cur = join(a);
}
// target unfolded without extra nPc from R's IsCpo only
{
  let T = split(R);
  // R has IsCpo and no standalone nPc before unfold
  const i = T.findIndex((x) => /^IsCpo\(/.test(x));
  T.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  // but R also needs the nPc that was moved - R has r1 nPc later
  // R: In, IsCpo, Pc, r10Pu, Cpo, rOn, nPu, nPc, Cpo, r1On, rOn, ...
  // After unfold R: In, nPc, rPu, Pc, r10Pu, Cpo, rOn, nPu, nPc, ... — TWO nPc again!
  console.log('UR', T.map(kk).join(' | '));
  console.log('U ', split(cur).map(kk).join(' | '));
  console.log('U->UR', hop(cur, join(T)));
}

// nsiin-35 path for fail 23
console.log('\n=== nsiin ===');
{
  const L2 = steps[23]!,
    R2 = steps[24]!;
  let c = L2;
  // bubble In Ps next to r1 On: want ..., In Ps r1, r1 On, ...
  let g = 0;
  while (g++ < 20) {
    const a = split(c);
    const iIn = a.findIndex((x) => /^\\In\s+\\Ps/.test(x));
    const iOn = a.findIndex((x) => kk(x) === 'r_1\\On');
    if (iIn + 1 === iOn) break;
    if (iIn < iOn) {
      const n = a.slice();
      [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
      if (!show(`In right ${g}`, c, join(n))) break;
      c = join(n);
    } else {
      const n = a.slice();
      [n[iOn], n[iOn + 1]] = [n[iOn + 1]!, n[iOn]!];
      if (!show(`On right ${g}`, c, join(n))) break;
      c = join(n);
    }
  }
  console.log('adj', split(c).map(kk).join(' | '));
  // apply nsiin-35: In Ps i, i On => i On, In Pn i
  {
    const a = split(c);
    const iIn = a.findIndex((x) => /^\\In\s+\\Ps/.test(x));
    a.splice(iIn, 2, 'r_1 \\On', '\\In \\Pn r_1');
    show('nsiin35', c, join(a));
  }
}

// drop second nPu - need rule. Try adjacent duplicates drop?
console.log('\n=== dup nPu ===');
{
  const L2 = steps[52]!,
    R2 = steps[53]!;
  let c = L2;
  // bubble two nPu adjacent
  let g = 0;
  while (g++ < 15) {
    const a = split(c);
    const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPu' ? i : -1)).filter((x) => x >= 0);
    if (idxs.length === 2 && idxs[1] === idxs[0]! + 1) break;
    const i0 = idxs[0]!,
      i1 = idxs[1]!;
    if (i1 > i0 + 1) {
      // move later nPu left
      const n = a.slice();
      [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
      if (!show(`nPu left ${g}`, c, join(n))) break;
      c = join(n);
    }
  }
  console.log('adj', split(c).map(kk).join(' | '));
  {
    const a = split(c);
    const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPu' ? i : -1)).filter((x) => x >= 0);
    a.splice(idxs[1]!, 1);
    show('drop dup', c, join(a));
    console.log('match R', fp(join(a)) === fp(R2));
  }
}
