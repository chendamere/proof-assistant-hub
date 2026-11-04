import { just, stepsFor, checkPath, fingerprint } from './ch19-lab';

const s = stepsFor(5, 'flat');
const L = s[3]!;
const R = s[4]!;

const path = [L];
let cur = L;
const go = (a: string, b: string, label: string) => {
  if (!cur.includes(a)) throw new Error('missing ' + label + ': ' + a);
  const next = cur.replace(a, b);
  const j = just(5, cur, next);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error('fail ' + label);
  cur = next;
  path.push(cur);
};

// Working mid that reaches R via derived: has both Pe and Pu
go('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}', 'reorder');
go('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\Pu,}', 'dup j');
go('{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\Pu,}', '{, i_0 \\Pu, j_0 \\Pu, j_0 \\Pu,}', '62 Pe→Pu?');
console.log('cur', cur);
console.log('to R?', just(5, cur, R));

// reset - try other
{
  let c = L;
  const steps: [string, string, string][] = [
    ['{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}', 'dup'],
    ['{, j_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pe j_0, j_0 \\Pu,}', 'reo'],
    ['{, j_0 \\Pu, i_0 \\Pe j_0, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pu, j_0 \\Pu,}', '62'],
    ['{, j_0 \\Pu, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pu,}', 'drop dup'],
  ];
  console.log('\nalt2');
  for (const [a, b, lab] of steps) {
    if (!c.includes(a)) {
      console.log('miss', lab, a);
      break;
    }
    const n = c.replace(a, b);
    const j = just(5, c, n);
    console.log(lab, j ?? 'FAIL');
    if (!j) break;
    c = n;
  }
  console.log('end', fingerprint(c) === fingerprint(R), c);
}

// Try with m1 that works to R
{
  console.log('\nm1 path');
  const m1 = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,}');
  console.log('L→m1', just(5, L, m1));
  // via reorder + 62 + reorder
  const p = [
    L,
    L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}'),
  ];
  let x = p[1]!;
  // null-62: i Pe j, j Pu ⟺ i Pe j, i Pu ? or replaces?
  const t1 = x.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,}');
  console.log('add Pu beside', just(5, x, t1));
  const t2 = t1.replace('{, i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,}');
  console.log('reorder to m1', just(5, t1, t2));
  console.log('m1→R', just(5, t2, R));
  console.log('full', checkPath(5, [L, p[1]!, t1, t2, R], null, true));
}
