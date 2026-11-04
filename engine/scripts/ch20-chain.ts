import fs from "fs";
import { just, ensure } from "./ch20-lab";
export function chain(thm: number, states: string[], label = "", save = false): boolean {
  let ok = true;
  for (let i = 0; i + 1 < states.length; i++) {
    const r = just(thm, states[i]!, states[i + 1]!);
    console.log(`${label} ${i}->${i + 1}: ${r ?? "FAIL"}`);
    if (!r) { ok = false; }
  }
  if (ok && save && states.length > 2) {
    const f = `engine/scripts/manual20-${thm}.json`;
    const m = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
    m[ensure(states[0]!) + " => " + ensure(states[states.length - 1]!)] = states.slice(1, -1).map((s) => ensure(s));
    fs.writeFileSync(f, JSON.stringify(m, null, 1));
    console.log(label, "SAVED", states.length - 2, "mids");
  }
  return ok;
}
export const SAVE = process.argv.includes("--save");
