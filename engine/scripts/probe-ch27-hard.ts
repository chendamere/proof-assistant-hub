/**
 * Targeted probes for unsolved ch27 mid-path patterns.
 */
import { ensure, just, hypFor, stepsFor, fingerprint } from './ch27-lab';

const fp = fingerprint;
function split(expr: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = ensure(expr);
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (s: string) => s.replace(/\s+/g, '');

function tryPath(thm: number, path: string[], hyp: { leftSide: string; rightSide: string } | null) {
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!, hyp);
    console.log(`  ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fp(path[i]!));
      console.log('   R', fp(path[i + 1]!));
      return false;
    }
  }
  return true;
}

function bubbleAtom(expr: string, atom: string, targetIdx: number): string[] {
  const a = split(expr);
  const k = kk(atom);
  let i = a.findIndex((x) => kk(x) === k);
  if (i < 0) throw new Error('no atom ' + atom);
  const path = [join(a)];
  while (i < targetIdx) {
    [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
    i++;
    path.push(join(a));
  }
  while (i > targetIdx) {
    [a[i - 1], a[i]] = [a[i]!, a[i - 1]!];
    i--;
    path.push(join(a));
  }
  return path;
}

// --- thm 65 then 2->3 reorder ---
{
  const steps = stepsFor(65, 'then');
  const hyp = hypFor(65);
  const L = steps[2]!;
  const R = steps[3]!;
  console.log('\n## 65 then 2->3');
  console.log('L', fp(L));
  console.log('R', fp(R));
  // try adjacent bubble toward R
  const A = split(L);
  const B = split(R);
  // find first mismatch and swap toward
  let cur = A.slice();
  const path = [join(cur)];
  for (let guard = 0; guard < 40; guard++) {
    if (fp(join(cur)) === fp(R)) break;
    // find leftmost position where cur differs from target multiset order
    const used = new Array(B.length).fill(false);
    const targetPos: number[] = [];
    for (const x of cur) {
      let f = -1;
      for (let j = 0; j < B.length; j++)
        if (!used[j] && kk(B[j]!) === kk(x)) {
          f = j;
          break;
        }
      used[f] = true;
      targetPos.push(f);
    }
    let swapped = false;
    for (let i = 0; i + 1 < cur.length; i++) {
      if (targetPos[i]! > targetPos[i + 1]!) {
        [cur[i], cur[i + 1]] = [cur[i + 1]!, cur[i]!];
        path.push(join(cur));
        swapped = true;
        break;
      }
    }
    if (!swapped) break;
  }
  console.log('bubble path len', path.length);
  tryPath(65, path, hyp);
}

// --- thm 65 then 4->5 In Ps -> In Pn ---
{
  const steps = stepsFor(65, 'then');
  const hyp = hypFor(65);
  const L = steps[4]!;
  const R = steps[5]!;
  console.log('\n## 65 then 4->5 In Ps->Pn');
  console.log('L', fp(L));
  console.log('R', fp(R));
  // need i On adjacent before In for nsiin-35
  // L: i nPu, IsCpo(i;r), In Ps i, Cpo(r), r On, i On, Fam, Rcpo
  // Goal has In Pn - use next-order-35: In Ps i, i On -> i On, In Pn i
  const a = split(L);
  console.log('atoms', a.map((x, i) => `${i}:${x}`).join(' | '));
  // move i On next to In Ps
  const iIn = a.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const iOn = a.findIndex((x) => kk(x) === kk('i \\On'));
  console.log('iIn', iIn, 'iOn', iOn);
  // want: ... In Ps i, i On ... then rewrite to i On, In Pn
  let cur = join(a);
  const path: string[] = [cur];
  // bubble i On left until just after In Ps
  {
    const arr = split(cur);
    let on = arr.findIndex((x) => kk(x) === kk('i \\On'));
    let inn = arr.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
    while (on !== inn + 1) {
      if (on > inn + 1) {
        [arr[on - 1], arr[on]] = [arr[on]!, arr[on - 1]!];
        on--;
      } else {
        // on < inn: move on right
        [arr[on], arr[on + 1]] = [arr[on + 1]!, arr[on]!];
        on++;
        inn = arr.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
      }
      path.push(join(arr));
      if (path.length > 30) break;
    }
    // rewrite In Ps, On -> On, In Pn
    inn = arr.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
    on = arr.findIndex((x) => kk(x) === kk('i \\On'));
    console.log('adj?', on === inn + 1, 'inn', inn, 'on', on);
    if (on === inn + 1) {
      arr[inn] = 'i \\On';
      arr[on] = '\\In \\Pn i';
      path.push(join(arr));
    }
  }
  // then bubble to R order
  {
    let curA = split(path[path.length - 1]!);
    for (let guard = 0; guard < 40; guard++) {
      if (fp(join(curA)) === fp(R)) break;
      const used = new Array(split(R).length).fill(false);
      const B = split(R);
      const targetPos: number[] = [];
      for (const x of curA) {
        let f = -1;
        for (let j = 0; j < B.length; j++)
          if (!used[j] && kk(B[j]!) === kk(x)) {
            f = j;
            break;
          }
        used[f] = true;
        targetPos.push(f);
      }
      let swapped = false;
      for (let i = 0; i + 1 < curA.length; i++) {
        if (targetPos[i]! > targetPos[i + 1]!) {
          [curA[i], curA[i + 1]] = [curA[i + 1]!, curA[i]!];
          path.push(join(curA));
          swapped = true;
          break;
        }
      }
      if (!swapped) break;
    }
  }
  console.log('path len', path.length, 'end==R', fp(path[path.length - 1]!) === fp(R));
  tryPath(65, path, hyp);
}

// --- thm 70 insert Rcpo via thm 69 ---
{
  const steps = stepsFor(70, 'flat');
  const L = steps[1]!;
  const R = steps[2]!;
  console.log('\n## 70 flat 1->2 add Rcpo(j;r)');
  console.log('L', fp(L));
  console.log('R', fp(R));
  // thm 69: IsCpo(i;r), i Os, &Tm(r) -> IsCpo(i;r), Rcpo(i;r), i Os, &Tm(r)
  // Need IsCpo(j;r), j Os, &Tm(r) contiguous then insert Rcpo(j;r)
  const a = split(L);
  console.log('atoms', a.map((x, i) => `${i}:${x}`).join(' | '));
  // L: IsCpo(i;r), i Os, IsCpo(j;r), j Os, &Tm(r)
  // Want: IsCpo(i;r), i Os, IsCpo(j;r), Rcpo(j;r), j Os, &Tm(r)
  // So need IsCpo(j), j Os, Tm together - currently IsCpo(j), j Os, Tm ARE contiguous at end
  // Direct application of thm 69 with i:=j?
  console.log('direct', just(70, L, R));
  // Try mid: just insert Rcpo between IsCpo(j) and j Os after ensuring pattern
  const mid = join(['IsCpo(i;r)', 'i \\Os', 'IsCpo(j;r)', 'j \\Os', '&Tm(r)']); // same
  // Maybe need Tm adjacent: IsCpo(j;r), j Os, &Tm(r) as subsequence matching thm 69
  console.log(
    'mini',
    just(
      70,
      ',IsCpo(j;r), j \\Os, &Tm(r),',
      ',IsCpo(j;r), Rcpo(j;r), j \\Os, &Tm(r),'
    )
  );
  console.log(
    'with i still',
    just(
      70,
      ',IsCpo(i;r), i \\Os, IsCpo(j;r), j \\Os, &Tm(r),',
      ',IsCpo(i;r), i \\Os, IsCpo(j;r), Rcpo(j;r), j \\Os, &Tm(r),'
    )
  );
  // Maybe need &Tm next to the Os pair only - try moving Tm?
  console.log(
    'thm69 id check context',
    just(
      70,
      ',IsCpo(j;r), j \\Os, &Tm(r), IsCpo(i;r), i \\Os,',
      ',IsCpo(j;r), Rcpo(j;r), j \\Os, &Tm(r), IsCpo(i;r), i \\Os,'
    )
  );
}

// Check next-order-35 availability at thm 65
{
  console.log('\n## nsiin-35 at 65');
  console.log(
    just(65, ',\\In \\Ps i, i \\On,', ',i \\On, \\In \\Pn i,')
  );
  console.log(
    just(65, ',i \\On, \\In \\Pn i,', ',\\In \\Ps i, i \\On,')
  );
  console.log(
    just(
      65,
      ',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, &Fam(r), Rcpo(i;r),',
      ',i \\nPu, IsCpo(i;r), i \\On, \\In \\Pn i, Cpo(r), r \\On, &Fam(r), Rcpo(i;r),'
    )
  );
}
