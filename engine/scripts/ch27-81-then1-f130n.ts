import { just, hypFor, stepsFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);

const L130 = steps[130]!;
const R131 = steps[131]!;
const R132 = steps[132]!;
const R133 = steps[133]!;

// Alt 131: Is|Pu|Rcpo|Pc instead of Is|Rcpo|Pu|Pc
const alt131 = join(
  (() => {
    const A = split(R131);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    // currently Is|Rcpo|Pu — swap to Is|Pu|Rcpo
    const n = [...A];
    [n[iRc], n[iPu]] = [n[iPu], n[iRc]];
    return n;
  })()
);
console.log('alt131', split(alt131).map(kk).join(' | '));
console.log('130→alt131', just(81, L130, alt131, hyp) ?? 'null');

// Can we reach alt131 in one rcpo-3 step? Yes if it's Is|Pu|Rcpo
console.log('direct add to alt131 shape', just(81, L130, alt131, hyp) ?? 'null');

// Alt 132: same Pu/Rcpo order as alt131 but with 132's other changes
console.log('\n132', split(R132).map(kk).join(' | '));
const alt132 = join(
  (() => {
    const A = split(R132);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (iRc < 0 || iPu < 0) return A;
    const n = [...A];
    if (iRc < iPu) [n[iRc], n[iPu]] = [n[iPu], n[iRc]];
    return n;
  })()
);
console.log('alt132', split(alt132).map(kk).join(' | '));
console.log('alt131→alt132', just(81, alt131, alt132, hyp) ?? 'null');
console.log('131→132', just(81, R131, R132, hyp) ?? 'null');

// What does 131→132 change?
function bag(s: string) {
  const m = new Map<string, number>();
  for (const x of split(s)) m.set(kk(x), (m.get(kk(x)) ?? 0) + 1);
  return m;
}
const b1 = bag(R131);
const b2 = bag(R132);
console.log('131 vs 132 multiset:');
for (const k of new Set([...b1.keys(), ...b2.keys()])) {
  const a = b1.get(k) ?? 0,
    b = b2.get(k) ?? 0;
  if (a !== b) console.log(`  ${k}: ${a}→${b}`);
}

// 132→133
console.log('\n133', split(R133).map(kk).join(' | '));
console.log('132→133', just(81, R132, R133, hyp) ?? 'null');
const alt133 = join(
  (() => {
    const A = split(R133);
    // 133 drops r10 Pu entirely!
    return A;
  })()
);
console.log('133 has Pu?', split(R133).some((x) => kk(x) === kk('r_10 \\Pu')));

// So 132→133 drops r10 Pu via rcpo-3 needing Is|Pu|Rcpo contig!
// Currently 132 has Is|Rcpo|Pu — WRONG order for rcpo-3 drop!
// That's why 132→133 fails! We need Is|Pu|Rcpo at 132 to drop Pu.

console.log('\n=== fix: use Is|Pu|Rcpo through 131-132, drop at 133 ===');
// alt131 = Is|Pu|Rcpo|Pc|... (same as 131 but Pu before Rcpo)
// alt132 = 132's content but Is|Pu|Rcpo
console.log('130→alt131', just(81, L130, alt131, hyp) ?? 'null');

// Build alt132 from 132 by swapping Pu before Rcpo
console.log('alt131→alt132', just(81, alt131, alt132, hyp) ?? 'null');

// From alt132 (Is|Pu|Rcpo|...) → 133 (Is|Rcpo|... no Pu) via rcpo-3
console.log('alt132→133', just(81, alt132, R133, hyp) ?? 'null');

// Also check if 131→132 failure is about Cpo(r) drop via rcpo-25
console.log('\nDetailed 131→132 token order diff (same multiset items):');
console.log('L', split(R131).map(kk).join(' | '));
console.log('R', split(R132).map(kk).join(' | '));
