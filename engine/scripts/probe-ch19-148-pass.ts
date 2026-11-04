import { stepsFor, just, hypFor } from './ch19-lab';

for (const part of ['base', 'then'] as const) {
  const hyp = part === 'then' ? hypFor(148) : hypFor(148, 0);
  // base uses hyp index? check - for induction base may be different
  const h = part === 'base' ? hypFor(148, 0) : hypFor(148, 0);
  // actually hypFor(148) for then; for base might need which=0 of base proof
  const s = stepsFor(148, part);
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(148, s[i]!, s[i + 1]!, part === 'then' ? hypFor(148) : null)) fails.push(i);
  }
  // retry base with hyp if needed
  if (part === 'base' && fails.length) {
    const fails2: number[] = [];
    const hb = hypFor(148, 0);
    for (let i = 0; i < s.length - 1; i++) {
      if (!just(148, s[i]!, s[i + 1]!, hb)) fails2.push(i);
    }
    console.log(part, 'n', s.length, 'fails', fails2.join(',') || 'NONE', '(with hyp0)');
  } else {
    console.log(part, 'n', s.length, 'fails', fails.join(',') || 'NONE');
  }
}
