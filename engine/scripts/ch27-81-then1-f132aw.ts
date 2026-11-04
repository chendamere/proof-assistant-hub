import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[133]!;
let s = all[132]!;
const path: string[] = [s];

function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function show(tag: string) {
  console.log(tag, split(s).map(kk).join(' | '));
}
function go(nxt: string, label: string): boolean {
  const nf = fp(nxt);
  if (nf === s) {
    console.log(label, 'NOOP');
    return false;
  }
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = nf;
    path.push(s);
    return true;
  }
  return false;
}
function swapItem(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) {
    console.log(label, 'missing/end', item);
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}

go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 drop Pu'
);
swapItem('Rcpo(i;r_10)', '2');
swapItem('Rcpo(i;r_10)', '3');
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '4 In past nPu');
// bubble In to before Rcpo
for (let g = 0; g < 10; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const j = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (i === j - 1) break;
  if (!swapItem('\\In \\Ps i', `5 In#${g}`)) break;
}
show('after In');
// nPu | Is(i;r) | iOn | nPcr | Is | Pc | Is(r1) | In | Rcpo

// Get to Is(i;r)|nPcr|... with nPu after nPcr and iOn not left of Is(i;r)|nPcr
swapItem('i \\nPu', '6a nPu past Is(i;r)'); // Is(i;r)|nPu|iOn|nPcr|Is
swapItem('i \\nPu', '6b nPu past iOn'); // Is(i;r)|iOn|nPu|nPcr|Is
swapItem('i \\nPu', '6c nPu past nPcr'); // Is(i;r)|iOn|nPcr|nPu|Is
swapItem('i \\On', '6d iOn past nPcr'); // Is(i;r)|nPcr|iOn|nPu|Is
swapItem('IsCpo(i;r)', '6e Is(i;r) past nPcr'); // nPcr|Is(i;r)|iOn|nPu|Is
show('after 6');

// Clear remaining left of Is: park Is(i;r), iOn, nPu past Is|Pc|Is(r1)|In
for (const [item, lab] of [
  ['IsCpo(i;r)', '7 Is(i;r)'],
  ['i \\On', '8 iOn'],
  ['i \\nPu', '9 nPu'],
] as const) {
  for (let g = 0; g < 15; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (i < 0 || j < 0 || i >= j - 1) {
      console.log(lab, 'parked');
      break;
    }
    if (!swapItem(item, `${lab}#${g}`)) break;
  }
  show('after ' + lab);
}

show('pre Is↔Pc');
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('left:', A.slice(0, i).map(kk).join(' | '));
  if (kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '10 Is past Pc');
  }
}
show('after 10');

// Need Pc|Is(r1)|Is|Rcpo — may need Is past Is(r1) and rearrange parked items
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('IsCpo(r_1;r)')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '11 Is past Is(r1)');
  } else console.log('11 around Is', A.slice(Math.max(0, i - 1), i + 4).map(kk));
}
show('after 11');

// Greedy toward tgt
const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 120; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, gi) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(gi);
  });
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!just(81, s, nxt, hyp)) continue;
    s = fp(nxt);
    path.push(s);
    moved = true;
    console.log('g', k0, '↔', k1);
    break;
  }
  if (!moved) {
    console.log('stuck', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH?', fp(s) === fp(tgt), 'steps', path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
