import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
const L = steps[130]!;
const R = steps[131]!;

function t(n: string, a: string, b: string) {
  const j = just(81, a, b, hyp);
  console.log(n, j ?? 'null');
  return j;
}

// Unfold IsCpo(i;r_10) via def-IsCpo
t(
  'unfold Is10 bare',
  ',IsCpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,'
);
t(
  'unfold Is10 keep Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'unfold Is10 in L positions',
  L,
  join(
    (() => {
      const A = split(L);
      const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(i, 1, 'i \\nPc r_10', 'r_10 \\Pu');
      return n;
    })()
  )
);

// Fold Is from nPc+Pu
t('fold Is10', ',i \\nPc r_10,r_10 \\Pu,', ',IsCpo(i;r_10),');

// After unfold: nPc|Pu|Rcpo — can we insert Is back by duplicating?
// undup Pu? Or add Is via reverse unfold while keeping Pu copy

// Duplicate r10 Pu then fold one pair into Is
t(
  'dup Pu then fold',
  ',i \\nPc r_10,r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);

// Reverse: from Is|Rcpo add by unfold-dup-fold pattern
// Step: unfold → nPc|Pu|Rcpo; need Is|Pu|Rcpo = fold(nPc,Pu)+extra Pu
// So need to DUP Pu first while unfolded: nPc|Pu|Pu|Rcpo → fold first pair: Is|Pu|Rcpo

t(
  'dup r10Pu when unfolded',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),'
);

// How to dup? undup reverse?
t('undup reverse Pu', ',r_10 \\Pu,', ',r_10 \\Pu,r_10 \\Pu,');

// Use rcpo-3 while unfolded? 

// Alternative: unfold Is(i;r) which gives i nPc r, r Pu — we already have i nPu and Is(i;r)
t(
  'unfold Is(i;r) bare',
  ',IsCpo(i;r),',
  ',i \\nPc r,r \\Pu,'
);
t(
  'unfold Is(i;r) in L',
  L,
  join(
    (() => {
      const A = split(L);
      const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
      const n = [...A];
      n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
      return n;
    })()
  )
);

// Bubble Is past Rcpo, use null — need i0 Pu. 
// Transfer: we have i nPu. Can connectivity turn nPu into Pu with Ps?
// Or use Bb if?

// Check steps around 130 — maybe earlier step had i Pu we can preserve by changing targets
console.log('\n--- nearby steps ---');
for (let i = 125; i <= 133; i++) {
  if (!steps[i]) continue;
  const toks = split(steps[i]!).filter(
    (x) => /Pu|Rcpo\(i|IsCpo\(i;r_10\)|nPc/.test(x)
  );
  console.log(i, toks.map(kk).join(' | '));
}

// Legal adjacent from L
console.log('\n--- legal from L ---');
{
  const A = split(L);
  for (let i = 0; i < A.length - 1; i++) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    const j = just(81, L, join(n), hyp);
    if (j) console.log(kk(A[i]!), '↔', kk(A[i + 1]!), j);
  }
  // non-swap: unfold Is10
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const u = [...A];
  u.splice(iIs, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  console.log('unfold Is10', just(81, L, join(u), hyp) ?? 'null');
  // add Pu between Is|Rcpo
  const a = [...A];
  a.splice(iIs + 1, 0, 'r_10 \\Pu');
  console.log('add Pu Is|Pu|Rcpo', just(81, L, join(a), hyp) ?? 'null');
}
