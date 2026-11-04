import { just, fingerprint as fp, ensure } from './ch27-lab';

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

console.log(
  'Ps past IsCpo(i1;r20) with IsCpo(i1;r10), no nPc',
  hop(
    fp(',IsCpo(i_1;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),IsCpo(i_2;r_10),'),
    fp(',IsCpo(i_1;r_10),IsCpo(i_1;r_20),i_1 \\Ps i_2,IsCpo(i_2;r_10),')
  )
);

// Park Ps to the right after job2
let cur = fp(
  ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const unfolded: string[] = [];

for (let g = 0; g < 40; g++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  // park after IsCpo(i1;r20) and IsCpo(j1;r20) — target: right before r10 nPc or at end of IsCpos
  const iNpcBridge = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r_20'));
  console.log(`g=${g} Ps@${iPs} bridge@${iNpcBridge} right=${A[iPs + 1]}`);
  if (iPs >= 0 && iNpcBridge >= 0 && iPs + 1 === iNpcBridge) {
    console.log('PARKED before r10 nPc r20');
    break;
  }
  if (iPs < 0 || iPs + 1 >= A.length) break;
  const B = A.slice();
  [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    continue;
  }
  const blocker = A[iPs + 1]!;
  const m = blocker.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  if (m) {
    const C = A.slice();
    C.splice(iPs + 1, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
    if (hop(cur, join(C))) {
      console.log('  unfold', blocker);
      cur = fp(join(C));
      unfolded.push(`IsCpo(${m[1]!.trim()};${m[2]!.trim()})`);
      continue;
    }
  }
  console.log('STUCK at', blocker);
  break;
}

// Fold unfolded
for (const key of unfolded) {
  const m = key.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  if (!m) continue;
  const npc = `${m[1]} \\nPc ${m[2]}`,
    pu = `${m[2]} \\Pu`;
  let c = cur;
  for (let g = 0; g < 40; g++) {
    const A = split(c);
    const i1 = A.findIndex((x) => kk(x) === kk(npc));
    const i2 = A.findIndex((x) => kk(x) === kk(pu));
    if (i1 < 0 || i2 < 0) break;
    if (Math.abs(i1 - i2) === 1) {
      const lo = Math.min(i1, i2);
      const B = A.slice();
      B.splice(lo, 2, key);
      if (hop(c, join(B))) {
        cur = fp(join(B));
        console.log('folded', key);
      }
      break;
    }
    const si = i1 < i2 ? i1 : i1 - 1;
    const B = A.slice();
    [B[si], B[si + 1]] = [B[si + 1]!, B[si]!];
    if (!hop(c, join(B))) break;
    c = fp(join(B));
    cur = c;
  }
}

console.log(
  'final',
  split(cur)
    .map((x, i) => `${i}:${x}`)
    .join(' | ')
);

// Now try classic addIs from this parked state (Ps right of IsCpos, like STMT)
console.log('\\n=== classic from parked ===');
{
  let c = cur;
  // unfold IsCpo(i1;r10)
  {
    const A = split(c);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const B = A.slice();
    B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
    console.log('unfold r10', hop(c, join(B)));
    c = fp(join(B));
  }
  // add nPc20 beside IsCpo(i1;r20)
  {
    const A = split(c);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
    const B = A.slice();
    B.splice(i + 1, 0, 'i_1 \\nPc r_20');
    console.log('add', hop(c, join(B)));
    c = fp(join(B));
  }
  // bubble Ps LEFT to nPc
  for (let g = 0; g < 30; g++) {
    const A = split(c);
    const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
    console.log(`bubble g=${g} Ps@${iPs} nPc@${iNpc} left=${A[iPs - 1]}`);
    if (iPs === iNpc + 1 || iNpc === iPs + 1) {
      console.log('adjacent');
      if (iNpc === iPs + 1) {
        /* Ps|nPc good */
      } else {
        // nPc|Ps → swap
        const B = A.slice();
        [B[iNpc], B[iPs]] = [B[iPs]!, B[iNpc]!];
        console.log('swap nPc-Ps', hop(c, join(B)));
        c = fp(join(B));
      }
      break;
    }
    const B = A.slice();
    [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
    if (hop(c, join(B))) {
      c = fp(join(B));
      continue;
    }
    const blocker = A[iPs - 1]!;
    const m = blocker.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (m) {
      const C = A.slice();
      C.splice(iPs - 1, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
      console.log('unfold blocker', blocker, hop(c, join(C)));
      if (hop(c, join(C))) {
        c = fp(join(C));
        continue;
      }
    }
    console.log('stuck', blocker);
    break;
  }
  // 111rev
  {
    const A = split(c);
    const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
    const B = A.slice();
    B[i!] = 'i_2 \\nPc r_20';
    console.log('111rev', hop(c, join(B)));
    c = fp(join(B));
  }
  // rcpo-5
  {
    let g = 0;
    while (g++ < 20) {
      const A = split(c);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
      const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
      if (iIs + 1 === iNpc) break;
      const si = iIs < iNpc ? iIs : iIs - 1;
      const B = A.slice();
      [B[si], B[si + 1]] = [B[si + 1]!, B[si]!];
      if (!hop(c, join(B))) {
        console.log('rcpo5 prep fail', A[si], A[si + 1]);
        break;
      }
      c = fp(join(B));
    }
    const A = split(c);
    const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
    const B = A.slice();
    B[iNpc!] = 'IsCpo(i_2;r_20)';
    console.log('rcpo-5', hop(c, join(B)));
    c = fp(join(B));
  }
  console.log(
    'has IsCpo(i2;r20)',
    split(c).some((x) => kk(x) === kk('IsCpo(i_2;r_20)'))
  );
  console.log(
    'has IsCpo(i1;r20)',
    split(c).some((x) => kk(x) === kk('IsCpo(i_1;r_20)'))
  );
}
