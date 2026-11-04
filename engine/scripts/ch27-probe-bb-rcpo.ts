import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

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

function t(n: string, a: string, b: string) {
  const j = just(81, a, b, hyp);
  let bb = false;
  try {
    bb = matchesDerivedBbTransition(ensure(a), ensure(b));
  } catch {
    bb = false;
  }
  console.log(n, j ?? 'null', 'bb=', bb);
}

// Bb def expand/fold Rcpo
t(
  'Bb expand Rcpo(r1) no nPu',
  ',Rcpo(r_1;r),',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'Bb fold Rcpo(r1)',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),'
);
t(
  'Bb fold with Is before',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);

// rcpo-34 to move r1On: need r1 nPc r
t(
  'unfold Is(r1) for nPc',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',r_1 \\nPc r,r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// After unfold, rcpo-34: Is... wait Is is gone. Need Is|nPc|On|Rcpo
// So: dup unfold material, fold one Is back, keep nPc
t(
  'dup nPc+Pu then fold one Is keep nPc? ',
  ',r_1 \\nPc r,r \\Pu,r_1 \\nPc r,r \\Pu,',
  ',IsCpo(r_1;r),r_1 \\nPc r,r \\Pu,'
);

// Simpler: don't unfold Is — add r1 nPc r another way
t(
  'add r1 nPc r',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),r_1 \\On,'
);

// Use existing r_10 nPc r — wrong j
// We had r1 nPc at step 125 before fold into Is(r1)

// From alt131 unfold Is(r1), use rcpo-34-like without Is via connectivity?
t(
  'nPc|On|Rcpo swap On past Rcpo',
  ',r_1 \\nPc r,r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\nPc r,Rcpo(r_1;r),r_1 \\On,'
);

// Full plan from alt131:
// 1. unfold Is(r1) → nPc|rPu|Cpo|rOn|Rcpo|Cpo10|r10On|r1On
// 2. move r1On left to after nPc: nPc|r1On|...|Rcpo or nPc|rPu|r1On|...
// 3. need Is back for rcpo-34: dup and fold
// OR fold rPu with something else

// Actually: keep Is, get r1 nPc from somewhere else (connectivity duplicate?)
// theorems undup for nPc?
t('undup rev nPc', ',r_1 \\nPc r,', ',r_1 \\nPc r,r_1 \\nPc r,');

// Read thenp0 for r1 nPu origin - it's the THEN case for r1 being null child
console.log('\nThen1 case is about i null (i nPu), then0 about r1 null');
console.log('So r1 nPu may be wrong tool — need different fold');

// Maybe 131→132 should use rcpo-54 or similar absorbing Cpo(r)|rOn into IsCpo(i;r)?
t(
  'Is(i;r) with Cpo rOn iOn absorb?',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\On,',
  ',IsCpo(i;r),'
);

// Look at step 132→133 more carefully - maybe skip 131's fold and go different route from alt131 to 133
const steps = stepsFor(81, 'then', 1).map(fp);
const alt131 = fp(
  join(
    (() => {
      const A = split(steps[130]!);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);
const s133 = steps[133]!;
console.log('\nalt131', split(alt131).map(kk).join(' | '));
console.log('133   ', split(s133).map(kk).join(' | '));
console.log('bag diff alt131→133:');
function bag(s: string) {
  const m = new Map<string, number>();
  for (const x of split(s)) m.set(kk(x), (m.get(kk(x)) ?? 0) + 1);
  return m;
}
const b1 = bag(alt131),
  b2 = bag(s133);
for (const k of new Set([...b1.keys(), ...b2.keys()])) {
  const a = b1.get(k) ?? 0,
    b = b2.get(k) ?? 0;
  if (a !== b) console.log(`  ${k}: ${a}→${b}`);
}
