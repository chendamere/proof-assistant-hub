import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[37]!);
const B = ensure(stepsFor(165, "flat")[38]!);
console.log("A", A);
console.log("B", B);
console.log("diff only nPu?", A.replace("i_0 \\nPu", "i_1 \\nPu") === B.slice(0, -0));
const m = ensure(A.replace(",i_0 \\nPu,", ",i_1 \\nPu,"));
console.log("m", m);
console.log("fp m==B", fingerprint(m) === fingerprint(B));
console.log("A->m", just(165, A, m));
console.log("A->B", just(165, A, B));
