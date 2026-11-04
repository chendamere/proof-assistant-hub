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
function must(label: string, a: string, b: string) {
  const j = hop(a, b);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error('fail ' + label);
  return fp(b);
}

// Full path: stmt → add IsCpo(i2;r10) keeping IsCpo(i1;r10)
let cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const path: string[] = [cur];

const step = (label: string, next: string) => {
  cur = must(label, cur, next);
  path.push(cur);
};

// 1. Add i1 nPc beside IsCpo(i1;r10) via soft rcpo-1
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_10');
  step('1 add nPc', join(B));
}

// 2. Bubble i1 Ps i2 to just before IsCpo(i1;r10) (rcpo-7 needs Ps before IsCpo)
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (iPs >= 0 && iIs >= 0 && iPs + 1 === iIs) break;
    if (iPs < 0 || iIs < 0) throw new Error('missing');
    // move Ps left toward IsCpo, or IsCpo right toward Ps
    if (iPs > iIs + 1) {
      // swap Ps left
      const B = A.slice();
      [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
      step(`2 bubble Ps left ${iPs}`, join(B));
    } else if (iPs < iIs) {
      // swap IsCpo left toward after Ps? or Ps right
      const B = A.slice();
      [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
      step(`2 bubble Ps right ${iPs}`, join(B));
    } else {
      // iPs > iIs but adjacent gap of 0 means iPs == iIs+1 done; else
      const B = A.slice();
      [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
      step(`2 bubble Is right ${iIs}`, join(B));
    }
  }
}
console.log('after bubble, snippet:', split(cur).slice(0, 8).join(' | '));

// 3. Drop nPc (IsCpo before it — may need to order IsCpo before nPc)
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
    if (iIs >= 0 && iNpc >= 0 && iIs < iNpc) break;
    if (iNpc < iIs) {
      // bubble nPc right or IsCpo left
      const B = A.slice();
      [B[iNpc], B[iNpc + 1]] = [B[iNpc + 1]!, B[iNpc]!];
      step(`3a nPc right`, join(B));
    } else {
      const B = A.slice();
      [B[iIs - 1], B[iIs]] = [B[iIs]!, B[iIs - 1]!];
      step(`3a Is left`, join(B));
    }
  }
  // Also need Ps before IsCpo
  {
    let g2 = 0;
    while (g2++ < 20) {
      const A = split(cur);
      const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      if (iPs + 1 === iIs) break;
      if (iPs < iIs) {
        const B = A.slice();
        [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
        step(`3b Ps right`, join(B));
      } else {
        const B = A.slice();
        [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
        step(`3b Ps left`, join(B));
      }
    }
  }
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B.splice(iNpc, 1);
  step('3 drop nPc', join(B));
}

console.log('before rcpo7:', split(cur).filter((x) => /IsCpo|Ps|nPc/.test(x)).join(' | '));

// 4. rcpo-7: IsCpo(i1)→IsCpo(i2) with Ps before
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B[iIs] = 'IsCpo(i_2;r_10)';
  step('4 rcpo-7', join(B));
}

// 5. add i2 nPc beside IsCpo(i2)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  const B = A.slice();
  B.splice(iIs + 1, 0, 'i_2 \\nPc r_10');
  step('5 add i2 nPc', join(B));
}

// 6. Ps sym
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const B = A.slice();
  B[iPs] = 'i_2 \\Ps i_1';
  step('6 Ps sym', join(B));
}

// 7. rcpo-7 back: need Ps (i2 Ps i1) before IsCpo(i2)
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('i_2 \\Ps i_1'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
    if (iPs + 1 === iIs) break;
    if (iPs < iIs) {
      const B = A.slice();
      [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
      step(`7a Ps right`, join(B));
    } else {
      const B = A.slice();
      [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
      step(`7a Ps left`, join(B));
    }
  }
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  const B = A.slice();
  B[iIs] = 'IsCpo(i_1;r_10)';
  step('7 rcpo-7 back', join(B));
}

// 8. Ps sym back
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_2 \\Ps i_1'));
  const B = A.slice();
  B[iPs] = 'i_1 \\Ps i_2';
  step('8 Ps sym back', join(B));
}

console.log('after transfer:', split(cur).filter((x) => /IsCpo|Ps|nPc/.test(x)).join(' | '));

// 9. rcpo-5: add IsCpo(i2;r10) — need IsCpo(i1) and i2 nPc
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
  const B = A.slice();
  B.splice(iNpc, 1, 'i_2 \\nPc r_10', 'IsCpo(i_2;r_10)');
  // actually rcpo-5 replaces? No: left IsCpo(i), j nPc → IsCpo(i), IsCpo(j)
  // so j nPc is DROPPED and IsCpo(j) added? Or nPc stays?
  // Looking at rule: left `,IsCpo(i;r), j \nPc r,` right `,IsCpo(i;r), IsCpo(j;r),`
  // So nPc is REPLACED by IsCpo(j)!
  const C = A.slice();
  C[iNpc] = 'IsCpo(i_2;r_10)';
  step('9 rcpo-5', join(C));
}

console.log('SUCCESS path length', path.length);
console.log('has IsCpo(i1)?', split(cur).some((x) => kk(x) === kk('IsCpo(i_1;r_10)')));
console.log('has IsCpo(i2)?', split(cur).some((x) => kk(x) === kk('IsCpo(i_2;r_10)')));
console.log('final', cur);
