/**
 * Pattern 6 for fail 124: bubble IsCpo next to r_10 Pu, rcpo-3.
 * Also probe 115→116 add Pus via rcpo-3 reverse.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then').map(fp);

function tryE(label: string, a: string, b: string) {
  const h = just(thm, a, b, hyp);
  console.log(label, h ?? 'FAIL');
  return !!h;
}

console.log('=== rcpo-3 at 115: IsCpo(i_1) → ∼, r_10 Pu ===');
{
  const cur = steps[115]!;
  const A = split(cur);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  // Replace IsCpo with ∼, r_10 Pu
  {
    const n = A.slice();
    n.splice(is, 1, '\\sim', 'r_10 \\Pu');
    tryE('Is→∼,r10Pu', cur, join(n));
  }
  // Replace IsCpo with ∼, r_10 Pu keeping Is? no
  // Add ∼, r_10 Pu via applying on a copy - insert after removing? 
  // Dual: have IsCpo, add r_10 Pu by... 
  // Try: insert r_10 Pu next to IsCpo without removing Is (not rcpo-3)
  {
    const n = A.slice();
    n.splice(is + 1, 0, 'r_10 \\Pu');
    tryE('insert r10Pu after Is', cur, join(n));
  }
  // Both IsCpos → add both Pus via sequential
  // IsCpo(i_2;r_20) → ∼, r_20 Pu
  {
    const is2 = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
    const n = A.slice();
    n.splice(is2, 1, '\\sim', 'r_20 \\Pu');
    tryE('Is2→∼,r20Pu', cur, join(n));
  }
}

console.log('\n=== Build path 124: park Is next to Pu then rcpo-3 ===');
{
  const cur = steps[124]!;
  const target = steps[125]!;
  // Idea: 
  // 1. Move r_10 Pu left next to IsCpo(i_1;r_10) 
  // 2. Apply rcpo-3: IsCpo, r_10 Pu  — wait rcpo-3 replaces IsCpo with ∼,r Pu OR reverse
  // Reverse: ∼, r Pu → IsCpo. Forward: IsCpo → ∼, r Pu.
  // To DROP an extra r Pu while keeping IsCpo: need a ∼ present, convert ∼,r Pu → IsCpo, then we'd have 2 IsCpos...
  // Unless: first IsCpo → ∼, r Pu (now 2 r Pus and a ∼, no IsCpo), then somehow merge/drop Pus, then ∼, r Pu → IsCpo.

  // Alternate pattern 6 reading from TeX labs:
  // "bubble IsCpo next to r0 Pu before Rcpo" — park IsCpo | r Pu | Rcpo contiguous
  // then use a rule that drops Pu between them?

  // Try thm with IsCpo | r Pu contiguous - drop Pu
  const A = split(cur);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  // Construct: ... IsCpo | r_10 Pu | ... (rest without that Pu)
  const n = A.filter((x) => kk(x) !== kk('r_10 \\Pu'));
  const is2 = n.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  n.splice(is2 + 1, 0, 'r_10 \\Pu');
  if (tryE('park r10Pu after Is', cur, join(n))) {
    // drop Pu
    const n2 = n.filter((x) => kk(x) !== kk('r_10 \\Pu'));
    tryE('then drop Pu', join(n), join(n2));
  }

  // Try: IsCpo | r_10 Pu | Rcpo(i_1) — move Rcpo next too
  {
    const parts = A.filter((x) => kk(x) !== kk('r_10 \\Pu') && kk(x) !== kk('Rcpo(i_1;r_10)'));
    const i = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    parts.splice(i + 1, 0, 'r_10 \\Pu', 'Rcpo(i_1;r_10)');
    tryE('Is|Pu|Rcpo cluster', cur, join(parts));
  }

  // Try function-cpo-37 shaped drop of the Pu sandwich block
  // Need: r_1 Pne, r_1 Pc, r_2 Pc, r_1 nPc r_2, r_10 Pu, r_20 Pu, Cpo, Cpo contiguous
  {
    const parts = A.slice();
    // Check if we can form the constellation
    const need = ['r_1 \\Pne r_2', 'r_1 \\Pc r_10', 'r_2 \\Pc r_20', 'r_1 \\nPc r_2', 'r_10 \\Pu', 'r_20 \\Pu', 'Cpo( r_10)', 'Cpo(r_20)'];
    console.log('have nPc r_1 r_2?', parts.some((x) => kk(x) === kk('r_1 \\nPc r_2')));
  }

  // Bubble r_10 Pu LEFT toward IsCpo
  let c = cur;
  for (let g = 0; g < 20; g++) {
    const parts = split(c);
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const isi = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (pu < 0) break;
    if (pu === isi + 1) {
      console.log('parked!');
      // Try: IsCpo | r_10 Pu → IsCpo  (drop) 
      const n2 = parts.slice();
      n2.splice(pu, 1);
      tryE('drop parked r10Pu', c, join(n2));
      // Try: IsCpo | r_10 Pu → ∼ | r_10 Pu | r_10 Pu? via rcpo-3 forward on Is
      const n3 = parts.slice();
      n3.splice(isi, 1, '\\sim', 'r_10 \\Pu');
      tryE('rcpo3 fwd on parked', c, join(n3));
      // Try: replace IsCpo|r_10 Pu with IsCpo (consume via reverse of insert)
      break;
    }
    // swap Pu left
    if (pu === 0) break;
    const n2 = parts.slice();
    [n2[pu - 1], n2[pu]] = [n2[pu]!, n2[pu - 1]!];
    if (!just(thm, c, join(n2), hyp)) {
      console.log('Pu cannot left past', kk(parts[pu - 1]!));
      // try swap the blocker right instead?
      break;
    }
    c = fp(join(n2));
    console.log('Pu left', g, 'past', kk(parts[pu - 1]!));
  }
}

console.log('\n=== FAIL 111: rcpo-8 hop IsCpo left over Cpo/On barrier ===');
{
  // From stuck: Is past Ons/Cpo(r_20) but stuck on r_10 nPc
  // Before stuck we had moved Is left past i_2 On, i_1 On, r_20 On, Cpo(r_20)
  // L original has Cpo(r_10)|r_10 On early. Goal: gather IsCpo with its Cpo,rOn for rcpo-8 reverse hop left
  let c = steps[111]!;
  // First move Is left as far as possible
  for (let g = 0; g < 20; g++) {
    const parts = split(c);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (is <= 0) break;
    const n = parts.slice();
    [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
    if (!just(thm, c, join(n), hyp)) break;
    c = fp(join(n));
  }
  console.log('after bubble', split(c).map(kk).join(' | '));
  // Now try to get Cpo(r_10), r_10 On adjacent before IsCpo for reverse rcpo-8
  // reverse rcpo-8: Cpo, rOn, IsCpo → IsCpo, Cpo, rOn
  {
    const parts = split(c);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    // Find Cpo(r_10) and r_10 On
    console.log(
      'Cpo(r_10)',
      parts.findIndex((x) => kk(x) === kk('Cpo( r_10)') || kk(x) === kk('Cpo(r_10)')),
      'r10On',
      parts.findIndex((x) => kk(x) === kk('r_10 \\On')),
      'Is',
      is
    );
  }
  // Try moving i_2 nPc left from near Is
  {
    const parts = split(c);
    const npc = parts.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
    console.log('npc at', npc, 'left', parts[npc - 1] && kk(parts[npc - 1]!));
    // bubble i_2 nPc left
    let c2 = c;
    for (let g = 0; g < 25; g++) {
      const p = split(c2);
      const j = p.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
      const want = 2; // after IsCpo(i_2)
      if (j <= want) {
        console.log('npc reached', j);
        break;
      }
      const n = p.slice();
      [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
      if (!just(thm, c2, join(n), hyp)) {
        console.log('npc stuck past', kk(p[j - 1]!));
        break;
      }
      c2 = fp(join(n));
      console.log('npc left past', kk(p[j - 1]!));
    }
    console.log('npc path', split(c2).map(kk).join(' | '));
  }
}
