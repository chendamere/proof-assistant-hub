import { ensure, just, stepsFor } from "./ch20-lab";

const s = stepsFor(165, "flat");
const hop = 30;
const A = ensure(s[hop]!);
const B = ensure(s[hop + 1]!);
console.log("A", A);
console.log("B", B);
console.log("just", just(165, A, B));

// Likely: i Ps i_0 -> i_1 Ps i_0 (and j)
const m0 = ensure(A.replace("i \\Ps i_0", "i_1 \\Ps i_0"));
const m1 = ensure(A.replace("j \\Ps j_0", "j_1 \\Ps j_0"));
console.log("A->m0", just(165, A, m0), "m0->B", just(165, m0, B));
console.log("A->m1", just(165, A, m1), "m1->B", just(165, m1, B));
const m01 = ensure(m0.replace("j \\Ps j_0", "j_1 \\Ps j_0"));
console.log("m0->m01", just(165, m0, m01), "m01->B", just(165, m01, B));
