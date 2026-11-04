import { just, stepsFor, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

function check(thm: number) {
  const hyp = hypFor(thm);
  let any = false;
  for (const part of ['base', 'then', 'flat'] as const) {
    try {
      const s = stepsFor(thm, part);
      if (!s || s.length < 2) continue;
      any = true;
      const fails: number[] = [];
      const useHyp = part === 'then' ? hyp : null;
      for (let i = 0; i < s.length - 1; i++) {
        const A = s[i]!;
        const B = s[i + 1]!;
        if (matchesDerivedBbTransition(A, B)) continue;
        if (!just(thm, A, B, useHyp)) fails.push(i);
      }
      console.log(
        `${thm} ${part} n=${s.length} ${fails.length ? 'FAIL ' + fails.join(',') : 'PASS'}${useHyp ? ' (hyp)' : ''}`
      );
    } catch {
      /* no part */
    }
  }
  if (!any) console.log(thm, 'EMPTY');
}

for (const t of [148, 154, 159, 161, 162]) check(t);
