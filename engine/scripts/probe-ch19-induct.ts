import { stepsFor, just, hypFor } from './ch19-lab';

for (const thm of [154, 159, 161, 162]) {
  for (const part of ['base', 'then'] as const) {
    try {
      const sp = stepsFor(thm, part);
      const hyp = part === 'then' ? hypFor(thm) : null;
      const fails: number[] = [];
      for (let i = 0; i < sp.length - 1; i++) {
        if (!just(thm, sp[i]!, sp[i + 1]!, hyp)) fails.push(i);
      }
      console.log(
        fails.length ? `FAIL ${thm}/${part} n=${sp.length}` : `PASS ${thm}/${part} n=${sp.length}`,
        fails.length ? fails.slice(0, 15).join(',') : ''
      );
    } catch (e) {
      console.log(`ERR ${thm}/${part}`, (e as Error).message.slice(0, 60));
    }
  }
}
