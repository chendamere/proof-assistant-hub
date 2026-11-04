import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

const s = stepsFor(162, "flat");
const A = ensure(s[13]!);
const B = ensure(s[14]!);
console.log("A", A);
console.log("B", B);

// Arm collapses to Or when it contains Or — try mids stripping one atom at a time
const arm =
  ",i \\Ps j,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\Ps j_0,\\Or,i_0 \\Os,j_0 \\Os,";
const items = [
  "i \\Ps j",
  "i \\Oc i_0",
  "j \\Oc j_0",
  "Rc(i_0; j_0)",
  "i_0 \\Ps j_0",
  "\\Or",
  "i_0 \\Os",
  "j_0 \\Os",
];

// Classic: absorb neighbors into Or one by one via identical-5 / error-code style
function wrap(inner: string) {
  return ensure(`,\\Bb{i \\Ps j}{${inner}}{,i \\Pnm j,},`);
}

const full = wrap(`{${arm}}`);
console.log("full==A", fingerprint(full) === fingerprint(A));

// Mid: just Or in true arm
const onlyOr = wrap("{,\\Or,}");
console.log("A->onlyOr", just(162, A, onlyOr), matchesDerivedBbTransition(A, onlyOr));
console.log("onlyOr->B", just(162, onlyOr, B), fingerprint(onlyOr) === fingerprint(B));

// Try absorbing from right of Or
let cur = arm;
const rights = ["j_0 \\Os", "i_0 \\Os"];
for (const x of rights) {
  const next = cur.replace(`,${x}`, "");
  const L = wrap(`{${cur}}`);
  const R = wrap(`{${next}}`);
  console.log("drop", x, just(162, L, R));
  cur = next;
}
console.log("after rights", cur, just(162, wrap(`{${cur}}`), onlyOr));

// Absorb from left of Or
cur = ",i \\Ps j,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\Ps j_0,\\Or,";
const lefts = ["i_0 \\Ps j_0", "Rc(i_0; j_0)", "j \\Oc j_0", "i \\Oc i_0", "i \\Ps j"];
for (const x of lefts) {
  const next = cur.replace(`${x},`, "");
  const L = wrap(`{${cur}}`);
  const R = wrap(`{${next}}`);
  console.log("dropL", x, just(162, L, R));
  cur = next;
}
console.log("final", cur, just(162, wrap(`{${cur}}`), B));
