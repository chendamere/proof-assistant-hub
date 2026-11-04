import { ensure, just, stepsFor, checkPath } from "./ch20-lab";
const thm = Number(process.argv[2] ?? 165);
const s = stepsFor(thm, "flat");
const hop = checkPath(thm, s, null, false);
const A = ensure(s[hop]!), B = ensure(s[hop + 1]!);
const items = (x: string) => x.split(",").map((t) => t.trim()).filter(Boolean);
const join = (it: string[]) => "," + it.join(",") + ",";
for (const [name, X, other] of [["fromA", A, B], ["fromB", B, A]] as const) {
  const it = items(X);
  console.log(name, it.length);
  const t0 = Date.now();
  for (let i = 0; i < it.length; i++)
    for (let j = 0; j < it.length; j++) {
      if (i === j) continue;
      const c = it.slice(); const [m] = c.splice(i, 1); c.splice(j, 0, m!);
      const st = join(c);
      const r = name === "fromA" ? just(thm, X, st) : just(thm, st, X);
      if (r) console.log("OK", it[i], "->", j, r, "\n  ", st);
    }
  console.log("time", Date.now() - t0);
}
