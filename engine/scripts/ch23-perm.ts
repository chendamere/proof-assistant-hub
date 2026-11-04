/**
 * Permutation path: npx tsx engine/scripts/ch23-perm.ts <thm> "A" "B" [--prefer=right]
 * If B is a permutation of A's top-level items, prints a chain of adjacent swaps (each verified).
 */
import { just, ensure } from './ch23-lab';
import { normalizeSpacing } from '../src/inferenceRules/utils';

export function items(e: string): string[] {
  const s = normalizeSpacing(e).trim();
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of s) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
export const join = (xs: string[]) => ', ' + xs.join(', ') + ',';
const key = (x: string) => x.replace(/\s+/g, '');

if (process.argv[1]?.includes('ch23-perm')) {
  const thm = Number(process.argv[2]);
  const A = items(process.argv[3]!);
  const B = items(process.argv[4]!);
  if (A.map(key).sort().join('|') !== B.map(key).sort().join('|')) {
    console.log('NOT A PERMUTATION');
    console.log('A-B', A.filter((x) => !B.map(key).includes(key(x))));
    console.log('B-A', B.filter((x) => !A.map(key).includes(key(x))));
    process.exit(1);
  }
  const cur = [...A];
  const chain: string[] = [join(cur)];
  let ok = true;
  for (let k = 0; k < B.length; k++) {
    let p = cur.findIndex((x, i) => i >= k && key(x) === key(B[k]!));
    while (p > k) {
      const next = [...cur];
      [next[p - 1], next[p]] = [next[p]!, next[p - 1]!];
      const j = just(thm, join(cur), join(next));
      if (!j) {
        console.log(`INVALID swap: ${cur[p - 1]}  <->  ${cur[p]}   in ${join(cur)}`);
        ok = false;
      }
      cur.splice(0, cur.length, ...next);
      chain.push(join(cur));
      p--;
    }
  }
  for (const c of chain) console.log(c);
  console.log(ok ? 'ALL VALID' : 'SOME INVALID');
}
