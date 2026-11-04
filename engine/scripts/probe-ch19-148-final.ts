import { just, hypFor, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
for (const part of ['base', 'then', 'flat'] as const) {
  try {
    const s = stepsFor(148, part);
    const fails: number[] = [];
    for (let i = 0; i < s.length - 1; i++) {
      if (!just(148, s[i]!, s[i + 1]!, hyp)) fails.push(i);
    }
    console.log(`${part} n=${s.length} fails=${fails.join(',') || 'PASS'}`);
  } catch (e) {
    console.log(`${part} error`, (e as Error).message);
  }
}
