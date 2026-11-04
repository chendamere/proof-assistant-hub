import { just, ensure, stepsFor } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const steps = stepsFor(38, 'base');
const L = steps[59]!;
const R = steps[60]!;
console.log('L', L);
console.log('R', R);

// When was Op dropped?
for (let i = 0; i + 1 < steps.length; i++) {
  const a = steps[i]!, b = steps[i + 1]!;
  const ca = (a.match(/\\Op/g) || []).length;
  const cb = (b.match(/\\Op/g) || []).length;
  if (ca !== cb) console.log(i, 'Op', ca, '->', cb, just(38, a, b, null));
}

// Try re-add Op then create-next-prev reverse
// Pattern: Oc, On, Op, Os <=> Oc, Os
{
  let cur = L;
  // Need to arrange n1: Oc ... On ... Op ... Os
  // Add n1 Op beside On
  {
    const a = split(cur);
    const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
    a.splice(iOn + 1, 0, 'n_1 \\Op');
    const mid = join(a);
    console.log('add n1 Op', hop(cur, mid));
  }
  // Add Op before Os
  {
    const a = split(cur);
    const iOs = a.findIndex((x) => kk(x) === 'n_1\\Os');
    a.splice(iOs, 0, 'n_1 \\Op');
    console.log('add Op before Os', hop(cur, join(a)));
  }
}

// Try: bubble On next to Os, with Op, then reverse cnp
// From hop 15 pattern: Oc, On, Op, Os
{
  // Reconstruct minimal
  const base = ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,';
  const drop = ',r_1 \\Oc n_1, n_1 \\Os,';
  console.log('minimal cnp rev', hop(base, drop));
  console.log('minimal cnp fwd', hop(drop, base));
  const noOp = ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,';
  console.log('drop On keep no Op', hop(noOp, drop));
  console.log('On,Os -> On,Op,Os', hop(noOp, base.replace('Oc n_1, n_1 \\On', 'Oc n_1, n_1 \\On')));
  console.log('add Op only', hop(noOp, ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,'));
}

// Maybe On drops together with something else via ~ 
{
  const a = split(L);
  // replace On with nothing but add ~ ?
  a.splice(a.findIndex((x) => kk(x) === 'n_1\\On'), 1);
  a.splice(a.findIndex((x) => kk(x) === 'n_2\\On'), 1);
  console.log('drop both', hop(L, join(a)), 'match R', join(a) === R.replace(/\s+/g,'') ? 'y' : 'n');
  console.log('fp', hop(L, R));
}

// Check if Op still in nearby steps around 59
for (let i = 50; i <= 65 && i < steps.length; i++) {
  const op = (steps[i]!.match(/\\Op/g) || []).length;
  const on = (steps[i]!.match(/\\On/g) || []).length;
  console.log(i, 'On', on, 'Op', op);
}
