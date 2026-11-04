import { just, fingerprint as fp, stepsFor, hypFor, ensure } from './ch27-lab';

const hyp = hypFor(65);
const A = stepsFor(65, 'then')[2]!;
const B = stepsFor(65, 'then')[3]!;
console.log('A', fp(A));
console.log('B', fp(B));

const path = [
  A,
  // move Fam past i nPu
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  // Fam past Cpo
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),',
  // Fam past r On
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, &Fam(r), i \\On, Rcpo(i;r),',
  // Fam past i On
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, &Fam(r), Rcpo(i;r),',
];
console.log('end==B', fp(path[path.length - 1]!) === fp(B));
for (let i = 0; i < path.length - 1; i++) {
  console.log(i, just(65, path[i]!, path[i + 1]!, hyp));
}

// Also verify Fam/i nPu swap alone
console.log(
  'Fam/nPu',
  just(65, ',&Fam(r), i \\nPu,', ',i \\nPu, &Fam(r),')
);
console.log(
  'Fam/nPu with IsCpo',
  just(
    65,
    ',IsCpo(i;r), &Fam(r), i \\nPu,',
    ',IsCpo(i;r), i \\nPu, &Fam(r),'
  )
);

// thm 69 In Ps->Pn path
const hyp69 = hypFor(69);
const s69 = stepsFor(69, 'then');
console.log('\n69 then 5->6');
console.log('L', fp(s69[5]!));
console.log('R', fp(s69[6]!));
// L: i nPu, IsCpo, In Ps, Cpo, r On, i On, i Os, Tm
// R: i nPu, Cpo, r On, i On, In Pn, IsCpo, i Os, Tm
const p69 = [
  s69[5]!,
  // move i On next to In Ps
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, i \\On, Cpo(r), r \\On, i \\Os, &Tm(r),',
  // wait need Cpo r On still - let me be careful
];
// Manual from earlier hard probe that almost worked
const path69 = [
  s69[5]!,
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), i \\On, r \\On, i \\Os, &Tm(r),', // swap i On left past r On?
];
// Use systematic: from hard probe for 65 which was similar
console.log('nsiin mini', just(69, ',\\In \\Ps i, i \\On,', ',i \\On, \\In \\Pn i,', hyp69));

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

let cur = split(s69[5]!);
const out = [join(cur)];
// bubble i On left until after In Ps
{
  let guard = 0;
  while (guard++ < 20) {
    const iIn = cur.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
    const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
    if (iOn === iIn + 1) break;
    if (iOn > iIn + 1) {
      [cur[iOn - 1], cur[iOn]] = [cur[iOn]!, cur[iOn - 1]!];
      const j = just(69, out[out.length - 1]!, join(cur), hyp69);
      console.log('swap left', j);
      if (!j) {
        console.log('broke', fp(out[out.length - 1]!), fp(join(cur)));
        break;
      }
      out.push(join(cur));
    } else break;
  }
}
console.log('adj', cur.map((x, i) => i + ':' + x).join(' | '));
{
  const iIn = cur.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
  if (iOn === iIn + 1) {
    cur[iIn] = 'i \\On';
    cur[iOn] = '\\In \\Pn i';
    const j = just(69, out[out.length - 1]!, join(cur), hyp69);
    console.log('rewrite', j);
    out.push(join(cur));
  }
}
// bubble to goal
const goal = split(s69[6]!);
for (let g = 0; g < 40; g++) {
  if (fp(join(cur)) === fp(s69[6]!)) break;
  const used = new Array(goal.length).fill(false);
  const targetPos: number[] = [];
  for (const x of cur) {
    let f = -1;
    for (let j = 0; j < goal.length; j++)
      if (!used[j] && kk(goal[j]!) === kk(x)) {
        f = j;
        break;
      }
    used[f] = true;
    targetPos.push(f);
  }
  let swapped = false;
  for (let i = 0; i + 1 < cur.length; i++) {
    if (targetPos[i]! > targetPos[i + 1]!) {
      const nxt = cur.slice();
      [nxt[i], nxt[i + 1]] = [nxt[i + 1]!, nxt[i]!];
      const j = just(69, join(cur), join(nxt), hyp69);
      if (!j) {
        console.log('bubble fail', i, cur[i], cur[i + 1], j);
        // try other inversion
        continue;
      }
      cur = nxt;
      out.push(join(cur));
      swapped = true;
      break;
    }
  }
  if (!swapped) {
    console.log('no swap progress', fp(join(cur)));
    break;
  }
}
console.log('reached', fp(join(cur)) === fp(s69[6]!), 'len', out.length);
