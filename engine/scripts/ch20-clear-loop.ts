/**
 * Find first fail in thm; try one-at-a-time splits for common compound hops.
 * Prints suggested mid TeX line if a 1-mid bridge works.
 */
import { ensure, just, stepsFor, checkPath } from "./ch20-lab";

const thm = Number(process.argv[2] ?? 165);
const s = stepsFor(thm, "flat");
const hop = checkPath(thm, s, null, false);
if (hop < 0) {
  console.log(thm, "CLEAR", s.length);
  process.exit(0);
}
const A = ensure(s[hop]!);
const B = ensure(s[hop + 1]!);
console.log("fail", hop, "/", s.length - 1);
console.log("A", A);
console.log("B", B);

type Cand = { label: string; mid: string };
const cands: Cand[] = [];

// Split double identical-73 style: replace first differing unary/binary atom
const aItems = A.split(",").filter(Boolean);
const bItems = B.split(",").filter(Boolean);
// Try: apply each single-token substitution from A toward B
if (A.includes("i \\Ps i_0") && B.includes("i_1 \\Ps i_0") && !A.includes("i_1 \\Ps i_0")) {
  cands.push({ label: "iPs0->i1", mid: ensure(A.replace("i \\Ps i_0", "i_1 \\Ps i_0")) });
}
if (A.includes("j \\Ps j_0") && B.includes("j_1 \\Ps j_0") && !A.includes("j_1 \\Ps j_0")) {
  cands.push({ label: "jPs0->j1", mid: ensure(A.replace("j \\Ps j_0", "j_1 \\Ps j_0")) });
}
if (A.includes("i \\nPu") && B.includes("i_1 \\nPu") && A.match(/i \\nPu/g)?.length === 1) {
  cands.push({ label: "inPu->i1", mid: ensure(A.replace("i \\nPu", "i_1 \\nPu")) });
}
if (A.includes("j \\nPu") && B.includes("j_1 \\nPu") && (A.match(/j \\nPu/g) || []).length <= 2) {
  cands.push({ label: "jnPu->j1", mid: ensure(A.replace(/,j \\nPu,/, ",j_1 \\nPu,")) });
}
if (B.includes("i \\Ps i_0") && !A.includes("i \\Ps i_0") && A.includes("i \\Oc i_0")) {
  cands.push({
    label: "add iPs0",
    mid: ensure(A.replace("i \\Oc i_0,", "i \\Oc i_0,i \\Ps i_0,")),
  });
}
if (B.includes("j \\Ps j_0") && !A.includes("j \\Ps j_0") && A.includes("j \\Oc j_0")) {
  cands.push({
    label: "add jPs0",
    mid: ensure(A.replace("j \\Oc j_0,", "j \\Oc j_0,j \\Ps j_0,")),
  });
}

for (const c of cands) {
  const a2m = just(thm, A, c.mid);
  const m2b = just(thm, c.mid, B);
  console.log(c.label, { a2m, m2b });
  if (a2m && m2b) {
    console.log("MID_OK");
    console.log(c.mid);
  }
}
