// usage: tsx engine/scripts/par-run.ts <thm> <chainsFile.json> [--save] [--n=12]
// chainsFile: { "name": ["A","m1",...,"B"], ... }
import fs from "fs";
import { spawn } from "child_process";
import { ensure } from "./ch20-lab";
const thm = +process.argv[2]!;
const chains: Record<string, string[]> = JSON.parse(fs.readFileSync(process.argv[3]!, "utf8"));
const N = +(process.argv.find((a) => a.startsWith("--n=")) ?? "--n=12").slice(4);
const pairs: { id: number; a: string; b: string; chain: string; idx: number }[] = [];
const seen = new Map<string, number>();
for (const [name, st] of Object.entries(chains))
  for (let i = 0; i + 1 < st.length; i++) {
    const key = ensure(st[i]!).replace(/\s+/g, "") + "=>" + ensure(st[i + 1]!).replace(/\s+/g, "");
    if (!seen.has(key)) { seen.set(key, pairs.length); }
    pairs.push({ id: seen.get(key)!, a: st[i]!, b: st[i + 1]!, chain: name, idx: i });
  }
const uniq = [...new Map(pairs.map((p) => [p.id, p])).values()].map((p, j) => ({ ...p, id: p.id }));
// re-number uniq ids densely
const dense = new Map<number, number>();
uniq.forEach((p, j) => dense.set(p.id, j));
const upairs = uniq.map((p) => ({ id: dense.get(p.id)!, a: p.a, b: p.b }));
fs.mkdirSync("engine/scripts/out/par", { recursive: true });
fs.writeFileSync("engine/scripts/out/par/pairs.json", JSON.stringify(upairs));
let done = 0;
const procs = [] as Promise<void>[];
for (let k = 0; k < N; k++) {
  procs.push(
    new Promise((res) => {
      const p = spawn("npx", ["tsx", "engine/scripts/par-worker.ts", String(thm), "engine/scripts/out/par/pairs.json", String(k), String(N), `engine/scripts/out/par/out${k}.json`], { shell: true, stdio: "ignore" });
      p.on("exit", () => res());
    })
  );
}
await Promise.all(procs);
const res = new Map<number, string | null>();
for (let k = 0; k < N; k++) {
  const f = `engine/scripts/out/par/out${k}.json`;
  if (fs.existsSync(f)) for (const o of JSON.parse(fs.readFileSync(f, "utf8"))) res.set(o.id, o.r);
}
let allOk = true;
for (const [name, st] of Object.entries(chains)) {
  const line: string[] = [];
  let ok = true;
  for (let i = 0; i + 1 < st.length; i++) {
    const key = ensure(st[i]!).replace(/\s+/g, "") + "=>" + ensure(st[i + 1]!).replace(/\s+/g, "");
    const r = res.get(dense.get(seen.get(key)!)!);
    line.push(r ?? "FAIL");
    if (!r) ok = false;
  }
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: ${line.map((x) => x.replace(/^(rules-of-|theorems-of-)/, "").slice(0, 28)).join(" | ")}`);
  if (!ok) allOk = false;
  if (ok && process.argv.includes("--save") && st.length > 2) {
    const f = `engine/scripts/manual20-${thm}.json`;
    const m = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
    m[ensure(st[0]!) + " => " + ensure(st[st.length - 1]!)] = st.slice(1, -1).map((s) => ensure(s));
    fs.writeFileSync(f, JSON.stringify(m, null, 1));
  }
}
