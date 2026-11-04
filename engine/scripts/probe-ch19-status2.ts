import { just, stepsFor, hypFor } from './ch19-lab';

const targets = [5, 7, 14, 17, 25, 128, 138, 139, 140, 141, 145, 148, 149, 151, 154, 159, 161, 162];

for (const thm of targets) {
  try {
    const s = stepsFor(thm, 'flat');
    if (!s || s.length < 2) {
      // try induction parts
      let any = false;
      for (const part of ['base', 'then'] as const) {
        try {
          const sp = stepsFor(thm, part);
          const hyp = hypFor(thm);
          const fails: number[] = [];
          for (let i = 0; i < sp.length - 1; i++) {
            if (!just(thm, sp[i]!, sp[i + 1]!, hyp)) fails.push(i);
          }
          console.log(
            fails.length ? `FAIL ${thm}/${part} n=${sp.length}` : `PASS ${thm}/${part} n=${sp.length}`,
            fails.length ? fails.slice(0, 12).join(',') : ''
          );
          any = true;
        } catch {
          /* no part */
        }
      }
      if (!any) console.log(`EMPTY ${thm}`);
      continue;
    }
    const fails: number[] = [];
    for (let i = 0; i < s.length - 1; i++) {
      if (!just(thm, s[i]!, s[i + 1]!)) fails.push(i);
    }
    if (fails.length) console.log(`FAIL ${thm} n=${s.length}`, fails.slice(0, 20).join(','));
    else console.log(`PASS ${thm} n=${s.length}`);
  } catch (e) {
    console.log(`ERR ${thm}`, (e as Error).message.slice(0, 80));
  }
}
