import { ensure, just, stepsFor, checkPath } from "./ch20-lab";
const thm = 165;
const s = stepsFor(thm, "flat");
const hop = checkPath(thm, s, null, false);
const A = ensure(s[hop]!), B = ensure(s[hop + 1]!);
const items = (x: string) => x.split(",").map((t) => t.trim()).filter(Boolean);
const join = (it: string[]) => "," + it.join(",") + ",";
function mv(st: string, item: string, to: number) {
  const it = items(st); const i = it.indexOf(item); if (i < 0) throw new Error("no " + item);
  it.splice(i, 1); it.splice(to, 0, item); return join(it);
}
let cur = A; const path = [A];
function step(item: string, to: number) {
  const nx = mv(cur, item, to);
  const j = just(thm, cur, nx);
  console.log(j ? "OK  " : "FAIL", item, "->", to, j ?? "");
  if (!j) { console.log(cur); console.log(nx); process.exit(1); }
  cur = nx; path.push(nx);
}
// move i Ps to just before j On (idx 6), then rule left of i On
step("i \\Ps i_1", 6);
step("i \\Ps i_1", 4);
// now: iPs iOn i_1On jOn j_1On jPs ; move j Ps before j On
step("j \\Ps j_1", 7);
// Ps's left: move one slot at a time
for (const p of ["i \\Ps i_1", "j \\Ps j_1"]) {
  while (true) {
    const it = items(cur); const idx = it.indexOf(p);
    const tgt = items(B).indexOf(p);
    if (idx <= tgt) break;
    step(p, idx - 1);
  }
}
console.log(just(thm, cur, B) ? "FINAL OK" : "FINAL FAIL");
console.log(path.join("\n"));
console.log(cur === B, items(cur).join("|") === items(B).join("|"));
