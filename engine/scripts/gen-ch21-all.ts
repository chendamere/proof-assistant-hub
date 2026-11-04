/**
 * Generates + checks the mid-step chains for ch21 theorems 52,53,58,59 and writes TeX proof blocks
 * to engine/scripts/out/ch21-proofs.json.
 */
import fs from "fs";
import { just } from "./ch21-lab";

type Items = string[];
const j = (it: Items) => `,${it.join(", ")},`;
const arm = (it: Items) => `, ${it.join(", ")},`;
const bb = (c: string, t: Items, f: Items) => `,\\Bb{${c}}{${arm(t)}}{${arm(f)}},`;

/** Move items[idx] right by `by` positions, one swap per step. Returns each intermediate list (excluding the start). */
function slide(start: Items, idx: number, by: number): Items[] {
  const out: Items[] = [];
  let cur = start.slice();
  for (let k = 0; k < by; k++) {
    const nxt = cur.slice();
    [nxt[idx + k], nxt[idx + k + 1]] = [nxt[idx + k + 1]!, nxt[idx + k]!];
    out.push(nxt);
    cur = nxt;
  }
  return out;
}
const last = <T,>(a: T[]) => a[a.length - 1]!;

// ---------------- 52 ----------------
function p52(): string[] {
  const P: string[] = [];
  const a0: Items = ["&Fam(i)", "i \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os"];
  P.push(j(a0));
  let cur: Items = ["i \\Oc m", "&Fam(i)", "&Fam(m)", "R(m)", "R(n)", "m \\Ps n", "m \\Os"];
  P.push(j(cur));
  // move Fam(m) (index 2) right across R(m), R(n), m Ps n
  for (const s of slide(cur, 2, 3)) P.push(j(s));
  cur = ["i \\Oc m", "&Fam(i)", "R(m)", "R(n)", "m \\Ps n", "&Fam(m)", "m \\Os"];
  // clear Fam(m)
  cur = ["i \\Oc m", "&Fam(i)", "R(m)", "R(n)", "m \\Ps n", "m \\Os"];
  P.push(j(cur));
  // Fam(i) (index 1) right across R(m), R(n), m Ps n, m Os
  for (const s of slide(cur, 1, 4)) P.push(j(s));
  return P;
}

// ---------------- 53 ----------------
function p53(): string[] {
  const X: Items = ["&Fam(i)", "j \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os"];
  const P: string[] = [];
  P.push(j(X));
  P.push(`,\\Bb{if(i \\Ps j)}{,}{,}, ${X.join(", ")},`);
  P.push(bb("if(i \\Ps j)", X, X));
  const T0: Items = ["i \\Ps j", ...X];
  const F0: Items = ["i \\nPs j", ...X];
  P.push(bb("", T0, F0));
  // true arm
  const T: Items[] = [
    T0,
    ["&Fam(i)", "i \\Ps j", "j \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os"],
    ["&Fam(i)", "i \\Ps j", "i \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os"],
    ["i \\Ps j", "&Fam(i)", "i \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os"],
    ["i \\Ps j", "i \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "&Fam(i)"],
    ["i \\Ps j", "j \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "&Fam(i)"],
  ];
  for (let a = 1; a < T.length; a++) P.push(bb("", T[a]!, F0));
  // false arm: Fam(i) after j Oc m (rule 11), then slide right
  const f1: Items = ["i \\nPs j", "j \\Oc m", "&Fam(i)", "R(m)", "R(n)", "m \\Ps n", "m \\Os"];
  P.push(bb("", last(T), f1));
  for (const s of slide(f1, 2, 4)) P.push(bb("", last(T), s));
  const Y: Items = ["j \\Oc m", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "&Fam(i)"];
  P.push(`,\\Bb{if(i \\Ps j)}{${arm(Y)}}{${arm(Y)}},`);
  P.push(`,\\Bb{if(i \\Ps j)}{,}{,}, ${Y.join(", ")},`);
  P.push(j(Y));
  return P;
}

// ---------------- 58 ----------------
function p58(): string[] {
  const P: string[] = [];
  P.push(",&Fam(i), i \\Pc j,");
  const t0: Items = ["&Fam(i)", "i \\Oc m", "j \\Oc n", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "n \\Os"];
  P.push(j(t0));
  let cur: Items = ["i \\Oc m", "&Fam(i)", "&Fam(m)", "j \\Oc n", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "n \\Os"];
  P.push(j(cur));
  // Fam(m) (idx 2) right across j Oc n, R(m), R(n), m Ps n
  for (const s of slide(cur, 2, 4)) P.push(j(s));
  cur = ["i \\Oc m", "&Fam(i)", "j \\Oc n", "R(m)", "R(n)", "m \\Ps n", "m \\Os", "n \\Os"];
  P.push(j(cur)); // Fam(m) cleared
  // Fam(i) (idx 1) right across j Oc n, R(m), R(n), m Ps n, m Os, n Os
  for (const s of slide(cur, 1, 6)) P.push(j(s));
  P.push(",i \\Pc j, &Fam(i),");
  return P;
}

// ---------------- 59 ----------------
function p59(): string[] {
  const P: string[] = [];
  const rest: Items = ["m \\Oc m_0", "n \\Oc n_0", "R(m_0)", "R(n_0)", "m_0 \\Ps n_0", "m_0 \\Os", "n_0 \\Os"];
  const X: Items = ["&Fam(i)", ...rest];
  P.push(",&Fam(i), m \\Pc n,");
  P.push(j(X));
  P.push(`,\\Bb{if(i \\Ps m)}{,}{,}, ${X.join(", ")},`);
  P.push(bb("if(i \\Ps m)", X, X));
  const T0: Items = ["i \\Ps m", ...X];
  const F0: Items = ["i \\nPs m", ...X];
  P.push(bb("", T0, F0));
  const T: Items[] = [
    T0,
    ["&Fam(i)", "i \\Ps m", ...rest],
    ["&Fam(i)", "i \\Ps m", "i \\Oc m_0", ...rest.slice(1)],
    ["i \\Ps m", "&Fam(i)", "i \\Oc m_0", ...rest.slice(1)],
  ];
  for (let a = 1; a < T.length; a++) P.push(bb("", T[a]!, F0));
  // Fam(i) Oc rule: i Oc m_0, Fam(i), Fam(m_0)
  let tcur: Items = ["i \\Ps m", "i \\Oc m_0", "&Fam(i)", "&Fam(m_0)", "n \\Oc n_0", "R(m_0)", "R(n_0)", "m_0 \\Ps n_0", "m_0 \\Os", "n_0 \\Os"];
  P.push(bb("", tcur, F0));
  // Fam(m_0) idx 3 right across n Oc n_0, R(m_0), R(n_0), m_0 Ps n_0
  for (const s of slide(tcur, 3, 4)) P.push(bb("", s, F0));
  tcur = ["i \\Ps m", "i \\Oc m_0", "&Fam(i)", "n \\Oc n_0", "R(m_0)", "R(n_0)", "m_0 \\Ps n_0", "m_0 \\Os", "n_0 \\Os"];
  P.push(bb("", tcur, F0)); // clear
  // Fam(i) idx 2 right across n Oc n_0, R, R, Ps, m_0 Os, n_0 Os (6)
  for (const s of slide(tcur, 2, 6)) P.push(bb("", s, F0));
  const tEnd: Items = ["i \\Ps m", "i \\Oc m_0", "n \\Oc n_0", "R(m_0)", "R(n_0)", "m_0 \\Ps n_0", "m_0 \\Os", "n_0 \\Os", "&Fam(i)"];
  const tBack: Items = ["i \\Ps m", ...["m \\Oc m_0"], ...tEnd.slice(2)];
  P.push(bb("", tBack, F0));
  // false arm
  const f1: Items = ["i \\nPs m", "m \\Oc m_0", "&Fam(i)", ...rest.slice(1)];
  P.push(bb("", tBack, f1));
  // Fam(i) idx 2 right across n Oc n_0, R, R, Ps, m_0 Os, n_0 Os (6)
  for (const s of slide(f1, 2, 6)) P.push(bb("", tBack, s));
  const Y: Items = [...rest, "&Fam(i)"];
  P.push(`,\\Bb{if(i \\Ps m)}{${arm(Y)}}{${arm(Y)}},`);
  P.push(`,\\Bb{if(i \\Ps m)}{,}{,}, ${Y.join(", ")},`);
  P.push(j(Y));
  P.push(",m \\Pc n, &Fam(i),");
  return P;
}

const dedupe = (P: string[]) => P.filter((s, i) => i === 0 || s.replace(/\s+/g, "") !== P[i - 1]!.replace(/\s+/g, ""));
const all: Record<number, string[]> = { 52: dedupe(p52()), 53: dedupe(p53()), 58: dedupe(p58()), 59: dedupe(p59()) };
const only = process.argv[2] ? [parseInt(process.argv[2], 10)] : [52, 53, 58, 59];
let total = 0;
for (const t of only) {
  const P = all[t]!;
  let f = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const r = just(t, P[i]!, P[i + 1]!);
    if (!r) {
      f++;
      console.log(`thm ${t} hop ${i} FAIL\n   A ${P[i]}\n   B ${P[i + 1]}`);
    }
  }
  console.log(`thm ${t}: ${P.length} steps, fails=${f}`);
  total += f;
}
fs.writeFileSync("engine/scripts/out/ch21-proofs.json", JSON.stringify(all, null, 1));
console.log("total fails", total);
