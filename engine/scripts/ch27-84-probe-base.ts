/**
 * Probe legal one-atom / soft hops for thm84 base fails.
 */
import { stepsFor, just, fingerprint as fp, ensure } from './ch27-lab';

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
  return just(84, a, b) ?? null;
}

const steps = stepsFor(84, 'base').map(fp);

// FAIL 14->15: add IsCpo(i;r10), k2 nPc r10, k2 Pu (+ reorder)
{
  const L = steps[14]!;
  console.log('\n=== base 14->15 ===');
  // try add k2 Pu alone
  for (const tok of ['k_2 \\Pu', 'k_2 \\nPc r_10', 'IsCpo(i;r_10)']) {
    const A = split(L);
    let found = false;
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, tok);
      const j = hop(L, join(n));
      if (j) {
        console.log('add', tok, 'at', i, '->', j);
        found = true;
        break;
      }
    }
    if (!found) console.log('add', tok, 'NO');
  }
  // try drop Rcpo(k2) via rcpo-52 with IsCpo contiguous
  console.log(
    'rcpo52 drop Rcpo(k2) minimal',
    hop(fp(',IsCpo(k_2;r_20),Rcpo(k_2;r_20),'), fp(',IsCpo(k_2;r_20),'))
  );
  console.log(
    'rcpo unfold k2 with Pu?',
    hop(
      fp(',k_2 \\Pu,Rcpo(k_2;r_20),'),
      fp(',k_2 \\Pu,')
    )
  );
  console.log(
    'thm-Rcpo-null',
    hop(fp(',k_2 \\Pu,Rcpo(k_2;r_20),IsCpo(k_2;r_20),'), fp(',k_2 \\Pu,IsCpo(k_2;r_20),'))
  );
}

// FAIL 19->20: add i0 Pne r1
{
  const L = steps[19]!;
  console.log('\n=== base 19->20 add i0 Pne r1 ===');
  const A = split(L);
  const tok = 'i_0 \\Pne r_1';
  for (let i = 0; i <= A.length; i++) {
    const n = A.slice();
    n.splice(i, 0, tok);
    const j = hop(L, join(n));
    if (j) {
      console.log('add at', i, '->', j);
      break;
    }
  }
  // with i Ps i0 and r1 Ps r10 contiguous?
  console.log(
    'soft with Ps context',
    hop(
      fp(',IsCpo(i;r_10),i \\Ps i_0,r_1 \\Ps r_10,Rcpo(i;r_10),'),
      fp(',IsCpo(i;r_10),i \\Ps i_0,r_1 \\Ps r_10,Rcpo(i;r_10),i_0 \\Pne r_1,')
    )
  );
  console.log(
    'identical-80 style Pu',
    hop(fp(',i \\Ps i_0,i_0 \\Pu,'), fp(',i \\Ps i_0,i_0 \\Pu,i \\Pu,'))
  );
}

// FAIL 17->18: Oc/Os expand dropping k2 nPc/Pu
{
  const L = steps[17]!;
  const R = steps[18]!;
  console.log('\n=== base 17->18 ===');
  console.log(
    'direct soft Oc?',
    hop(
      fp(',i \\Pnm j,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),'),
      fp(',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,i_0 \\Pnm j_0,i_0 \\Os,j_0 \\Os,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),')
    )
  );
  // try add Oc alone
  for (const tok of ['i \\Oc i_0', 'i_0 \\Os', 'i_0 \\Pnm j_0']) {
    let found = false;
    const A = split(L);
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, tok);
      if (hop(L, join(n))) {
        console.log('add', tok, 'at', i, hop(L, join(n)));
        found = true;
        break;
      }
    }
    if (!found) console.log('add', tok, 'NO');
  }
  // drop k2 Pu
  {
    const A = split(L);
    const i = A.findIndex((x) => kk(x) === kk('k_2 \\Pu'));
    if (i >= 0) {
      const n = A.slice();
      n.splice(i, 1);
      console.log('drop k2 Pu', hop(L, join(n)));
    }
  }
}
