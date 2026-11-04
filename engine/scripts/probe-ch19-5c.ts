import { just, stepsFor, checkPath, fingerprint } from './ch19-lab';

const s = stepsFor(5, 'flat');
const L = s[3]!;
const R = s[4]!;

function tryPath(label: string, steps: string[]) {
  console.log('\n==', label);
  const f = checkPath(5, steps, null, true);
  if (f < 0) console.log('OK endfp', fingerprint(steps[steps.length - 1]!) === fingerprint(R));
}

const m_reo = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}');
const m_both = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,}');
const m_pu_first = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}');

// From reo: introduce Pu via 62-style
const fromReo = [
  '{, i_0 \\Pe j_0, j_0 \\Pu,}',
  '{, i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,}',
  '{, i_0 \\Pu, i_0 \\Pe j_0, j_0 \\Pu,}',
  '{, i_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}',
  '{, i_0 \\Pu, j_0 \\Pu,}',
  '{, j_0 \\Pu, i_0 \\Pu,}',
];
{
  let cur = m_reo;
  const path = [L, cur];
  for (const nextFrag of fromReo.slice(1)) {
    const prev = fromReo[fromReo.indexOf(nextFrag) - 1] ?? fromReo[0]!;
    // find prev in cur
    let found = false;
    for (const p of fromReo) {
      if (cur.includes(p) && p !== nextFrag) {
        const n = cur.replace(p, nextFrag);
        if (n !== cur) {
          const j = just(5, cur, n);
          console.log('hop', p.slice(0, 40), '→', nextFrag.slice(0, 40), j ?? 'FAIL');
          if (j) {
            cur = n;
            path.push(cur);
            found = true;
            break;
          }
        }
      }
    }
    if (!found) {
      // try direct replace of last known
      const last = path[path.length - 1]!;
      // skip
    }
  }
}

// Systematic: what rules turn Pe into Pu in false arm?
console.log('\nL→m_both', just(5, L, m_both));
console.log('m_both→R', just(5, m_both, R));

// path L -reo-> -add Pu-> -reo to both-> R
const t1 = m_reo.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,}');
console.log('reo→addPu', just(5, m_reo, t1));
const t2 = t1.replace('{, i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,}');
console.log('→both', just(5, t1, t2));
console.log('both→R', just(5, t2, R));
tryPath('reo-add-both-R', [L, m_reo, t1, t2, R]);

// via null-62 after putting Pe j and j Pu adjacent differently  
// theorems-of-node-null-comparison-62-iujui: i Pu, j Pu, i Pe j ?
const u1 = m_reo.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, i_0 \\Pu,}');
console.log('reo→u1', just(5, m_reo, u1));
const u2 = m_reo.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pu, i_0 \\Pe j_0, j_0 \\Pu,}');
console.log('reo→u2', just(5, m_reo, u2));

// Check bare fragments
const frags: [string, string][] = [
  [', i_0 \\Pe j_0, j_0 \\Pu,', ', i_0 \\Pu, j_0 \\Pu,'],
  [', i_0 \\Pe j_0, j_0 \\Pu,', ', i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,'],
  [', i_0 \\Pe j_0, j_0 \\Pu,', ', i_0 \\Pe j_0, j_0 \\Pu, i_0 \\Pu,'],
  [', j_0 \\Pu, i_0 \\Pe j_0,', ', j_0 \\Pu, i_0 \\Pu,'],
  [', j_0 \\Pu, i_0 \\Pe j_0,', ', j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,'],
  [', i_0 \\Pe j_0, i_0 \\Pu,', ', i_0 \\Pu,'],
  [', i_0 \\Pe j_0, i_0 \\Pu, j_0 \\Pu,', ', i_0 \\Pu, j_0 \\Pu,'],
];
console.log('\nbare frags in context:');
for (const [a, b] of frags) {
  if (!L.includes(a) && !m_reo.includes(a) && !m_both.includes(a)) {
    // try on m_reo-built
  }
  const base = L.includes(a) ? L : m_reo.includes(a) ? m_reo : m_both.includes(a) ? m_both : null;
  if (!base) {
    console.log('skip', a.slice(0, 35));
    continue;
  }
  const n = base.replace(a, b);
  console.log(just(5, base, n) ?? 'FAIL', '::', a.slice(0, 35), '=>', b.slice(0, 35));
}
