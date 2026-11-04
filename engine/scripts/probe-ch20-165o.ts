import { ensure, just, stepsFor } from "./ch20-lab";

const s = stepsFor(165, "flat");
const hop = 21;
const A = ensure(s[hop]!);
const B = ensure(s[hop + 1]!);
console.log("A", A);
console.log("B", B);
console.log("just", just(165, A, B));

// Diff-guided mids: print lengths
console.log("n steps", s.length);
// Try common: add Ps on i_0/j_0 creates
const mids = [
  ensure(
    A.replace(
      "i \\Oc i_0,j \\Oc j_0,",
      "i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,"
    )
  ),
  ensure(A.replace("i \\Oc i_0,", "i \\Oc i_0,i \\Ps i_0,")),
  ensure(A.replace("j \\Oc j_0,", "j \\Oc j_0,j \\Ps j_0,")),
];
for (let i = 0; i < mids.length; i++) {
  console.log(`A->m${i}`, just(165, A, mids[i]!));
  console.log(`m${i}->B`, just(165, mids[i]!, B));
}
