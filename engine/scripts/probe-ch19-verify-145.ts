import { stepsFor, just } from "./ch19-lab";
const s = stepsFor(145, "flat");
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) if (!just(145, s[i]!, s[i+1]!)) fails.push(i);
console.log(fails.length ? `FAIL 145 n=${s.length} ${fails.slice(0,20)}` : `PASS 145 n=${s.length}`);
const s141 = stepsFor(141, "flat");
const f141: number[] = [];
for (let i = 0; i < s141.length - 1; i++) if (!just(141, s141[i]!, s141[i+1]!)) f141.push(i);
console.log(f141.length ? `FAIL 141 n=${s141.length}` : `PASS 141 n=${s141.length}`);
