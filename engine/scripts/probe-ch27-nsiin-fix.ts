import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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

const thm = 81;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
// After clear2, fails may have shifted — find In Ps -> In Pn transitions
for (let i = 0; i + 1 < steps.length; i++) {
  if (just(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
  const A = split(steps[i]!);
  const B = split(steps[i + 1]!);
  const hasPs = A.some((x) => /^\\In\s+\\Ps/.test(x));
  const hasPn = B.some((x) => /^\\In\s+\\Pn/.test(x));
  if (!hasPs || !hasPn) continue;
  console.log('\nfail', i);
  console.log(
    'L around In:',
    A.map((x, j) => `${j}:${kk(x)}`).join(' ')
  );
  const iIn = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  const subj = A[iIn]!.replace(/^\\In\s+\\Ps\s+/, '').trim();
  const iOn = A.findIndex((x) => kk(x) === kk(`${subj} \\On`));
  console.log('iIn', iIn, 'iOn', iOn, 'subj', subj);
  // try swap IsCpo left past In
  if (iIn + 1 < A.length && /^IsCpo/.test(A[iIn + 1]!)) {
    const n = A.slice();
    [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
    console.log('IsCpo past In', just(thm, steps[i]!, join(n), hyp));
  }
  // try In right past next
  if (iIn + 1 < A.length) {
    const n = A.slice();
    [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
    console.log('In right', kk(A[iIn + 1]!), just(thm, steps[i]!, join(n), hyp));
  }
  // try between In and On all adjacent
  for (let j = iIn; j < iOn; j++) {
    const n = A.slice();
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    const h = just(thm, steps[i]!, join(n), hyp);
    console.log(`  swap ${j} ${kk(A[j]!)}<->${kk(A[j + 1]!)}`, h);
  }
}
