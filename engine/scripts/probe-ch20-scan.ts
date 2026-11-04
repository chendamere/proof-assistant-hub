import { stepsFor, checkPath, hypFor, ensure, just, fingerprint } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";
import fs from "fs";

const CHAPTER = "Rules_of_Number_More_Less_Than";
const table = JSON.parse(fs.readFileSync("proof-steps-table.json", "utf8")) as Record<
  string,
  string[]
>;
const ind = JSON.parse(fs.readFileSync("public/induction-display.json", "utf8")).proofs as Record<
  string,
  Array<{ base: string[]; then: string[] }>
>;

const thms = new Set<number>();
for (const k of Object.keys(table)) {
  if (!k.startsWith(CHAPTER + "::")) continue;
  const m = k.match(/::(\d+)::/);
  if (m) thms.add(parseInt(m[1]!, 10));
}
for (const k of Object.keys(ind)) {
  if (!k.startsWith(CHAPTER + "::")) continue;
  const m = k.match(/::(\d+)::/);
  if (m) thms.add(parseInt(m[1]!, 10));
}

const fails: Array<{ thm: number; part: string; hop: number }> = [];
for (const thm of [...thms].sort((a, b) => a - b)) {
  const flatKey = Object.keys(table).find((k) => k.startsWith(`${CHAPTER}::${thm}::`));
  if (flatKey && table[flatKey]!.length > 1) {
    const hop = checkPath(thm, table[flatKey]!, null, false);
    if (hop >= 0) fails.push({ thm, part: "flat", hop });
  }
  const indKey = Object.keys(ind).find((k) => k.startsWith(`${CHAPTER}::${thm}::`));
  if (indKey) {
    for (let pi = 0; pi < ind[indKey]!.length; pi++) {
      const hyp = hypFor(thm, pi);
      for (const part of ["base", "then"] as const) {
        const steps = ind[indKey]![pi]![part];
        if (!steps || steps.length < 2) continue;
        const hop = checkPath(thm, steps, hyp, false);
        if (hop >= 0) fails.push({ thm, part: `${part}@${pi}`, hop });
      }
    }
  }
}
console.log("fails", fails.length);
for (const f of fails) console.log(JSON.stringify(f));
