import { loadFlat1, ensure, j } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const from = Number(process.argv[2] ?? 0);
const to = Number(process.argv[3] ?? s.length - 1);
for (let i = from; i <= to; i++) {
  const nxt = i + 1 < s.length ? j(s[i]!, s[i + 1]!) : '-';
  console.log(`[${i}] (->${i + 1}: ${nxt ?? 'FAIL'}) ${ensure(s[i]!)}`);
}
