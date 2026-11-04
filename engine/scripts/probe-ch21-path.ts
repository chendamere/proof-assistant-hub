import fs from "fs";
import { just, stepsFor } from "./ch21-lab";
// usage: tsx probe-ch21-path.ts <thm> [file with one step per line]  (no file => current flat steps)
// Reports every hop (does not stop at first failure).
const thm = parseInt(process.argv[2]!, 10);
const lines = process.argv[3]
  ? fs
      .readFileSync(process.argv[3]!, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
  : stepsFor(thm, "flat");
let fails = 0;
for (let i = 0; i < lines.length - 1; i++) {
  const j = just(thm, lines[i]!, lines[i + 1]!, null);
  if (!j) fails++;
  console.log(` ${i}->${i + 1}: ${j ?? "FAIL"}`);
}
console.log("fails", fails);
