export { CHAPTER, ensure, fingerprint, just, indexFor } from './ch23-lab';
export type { Hyp } from './ch23-lab';
import fs from 'fs';
import { CHAPTER, just } from './ch23-lab';
import type { Hyp } from './ch23-lab';

export function hypFor(thm: number, which = 0): Hyp {
  const d = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
    proofs?: Record<string, Array<{ hypothesis: { left: string; right: string } | null }>>;
  };
  for (const [k, v] of Object.entries(d.proofs ?? {})) {
    if (k.startsWith(CHAPTER + '::' + thm + '::')) {
      const h = v[which]?.hypothesis;
      return h ? { leftSide: h.left, rightSide: h.right } : null;
    }
  }
  return null;
}

/** flat steps (split on bare ',' into chunks) or induction base/then */
export function stepsFor(thm: number, part: string, proofIdx = 0): string[] {
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
    string,
    Array<{ base: string[]; then: string[] }>
  >;
  if (part === 'base' || part === 'then') {
    const key = Object.keys(ind).find((k) => k.startsWith(`${CHAPTER}::${thm}::`));
    if (!key) throw new Error('no induction for ' + thm);
    return ind[key]![proofIdx]![part];
  }
  const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
  const tk = Object.keys(table).find((k) => k.startsWith(`${CHAPTER}::${thm}::`))!;
  return table[tk]!;
}
export function hasInduction(thm: number): boolean {
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<string, unknown>;
  return Object.keys(ind).some((k) => k.startsWith(`${CHAPTER}::${thm}::`));
}
