import fs from "fs";
import { just, ensure } from "./ch21-lab";
// usage: tsx probe-ch21-pairs.ts <thm> <file>; file has blocks "A\nB\n\n"
const thm = parseInt(process.argv[2]!, 10);
const blocks = fs.readFileSync(process.argv[3]!, "utf8").split(/\r?\n\s*\r?\n/).map((b) => b.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)).filter((b) => b.length >= 2);
for (const b of blocks) {
  console.log(just(thm, ensure(b[0]!), ensure(b[1]!)) ?? "FAIL", "|", b[0], "=>", b[1]);
}
