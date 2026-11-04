// usage: tsx engine/scripts/par-worker.ts <thm> <pairsFile> <k> <n> <outFile>
import fs from "fs";
import { just } from "./ch20-lab";
const [thm, pairsFile, k, n, outFile] = process.argv.slice(2);
const pairs: { id: number; a: string; b: string }[] = JSON.parse(fs.readFileSync(pairsFile!, "utf8"));
const out: { id: number; r: string | null }[] = [];
for (const p of pairs) {
  if (p.id % +n! !== +k!) continue;
  out.push({ id: p.id, r: just(+thm!, p.a, p.b) });
  fs.writeFileSync(outFile!, JSON.stringify(out));
}
fs.writeFileSync(outFile!, JSON.stringify(out));
