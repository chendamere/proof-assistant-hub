import { ensure, just, stepsFor } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

for (const [thm, hop] of [
  [164, 10],
  [165, 9],
] as const) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log("===", thm, hop, "of", s.length - 1, "===");
  console.log("A", A);
  console.log("B", B);
  console.log("just", just(thm, A, B), "der", matchesDerivedBbTransition(A, B));
}

// 164: likely nPu -> nPu on copy (identical-80 style) or similar
const A164 = ensure(stepsFor(164, "flat")[10]!);
const B164 = ensure(stepsFor(164, "flat")[11]!);
const m164 = [
  // if A has i nPu and B has i_0 nPu
  A164.replace("i \\nPu", "i_0 \\nPu"),
  A164.replace("j \\Pu", "j_0 \\Pu"),
];
console.log("---164---");
for (let i = 0; i < m164.length; i++) {
  const m = ensure(m164[i]!);
  console.log(`A->m${i}`, just(164, A164, m));
  console.log(`m${i}->B`, just(164, m, B164));
}

const A165 = ensure(stepsFor(165, "flat")[9]!);
const B165 = ensure(stepsFor(165, "flat")[10]!);
console.log("---165 try Ps insert one at a time---");
const m165 = [
  ensure(
    ",i \\Oc i_1,i \\Ps i_1,i \\nPu,j \\Oc j_1,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\Oc j_1,j \\Ps j_1,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
];
for (let i = 0; i < m165.length; i++) {
  console.log(`A->m${i}`, just(165, A165, m165[i]!));
  console.log(`m${i}->B`, just(165, m165[i]!, B165));
}
