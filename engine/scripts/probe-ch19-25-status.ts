import { just, stepsFor } from './ch19-lab';
for (const t of [5, 7, 14, 17, 25, 128, 138, 140, 149, 151]) {
  const s = stepsFor(t, 'flat');
  const f: number[] = [];
  for (let i = 0; i < s.length - 1; i++) if (!just(t, s[i]!, s[i + 1]!)) f.push(i);
  console.log(f.length ? `FAIL ${t} n=${s.length} ${f.join(',')}` : `PASS ${t} n=${s.length}`);
}
