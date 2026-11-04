import { ensure, just, stepsFor } from "./ch20-lab";

for (const [thm, hop] of [
  [164, 12],
  [165, 11],
] as const) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log("===", thm, hop, "===");
  console.log("A", A);
  console.log("B", B);
  console.log("just", just(thm, A, B));
}

const A164 = ensure(stepsFor(164, "flat")[12]!);
const B164 = ensure(stepsFor(164, "flat")[13]!);
// likely drop Ps while reordering
const m164 = [
  ensure(",i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,j_0 \\Pu,i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j_0 \\Pu,i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,j_0 \\Pu,i_0 \\nPu,i \\Ps i_0,i_0 \\Os,j_0 \\Os,"),
];
console.log("---164---");
for (let i = 0; i < m164.length; i++) {
  console.log(`A->m${i}`, just(164, A164, m164[i]!));
  console.log(`m${i}->B`, just(164, m164[i]!, B164));
}

const A165 = ensure(stepsFor(165, "flat")[11]!);
const B165 = ensure(stepsFor(165, "flat")[12]!);
const m165 = [
  // nPu transfer one side
  A165.replace("i \\nPu", "i_1 \\nPu"),
  A165.replace("j \\nPu", "j_1 \\nPu"),
];
console.log("---165---");
console.log("A", A165);
console.log("B", B165);
for (let i = 0; i < m165.length; i++) {
  const m = ensure(m165[i]!);
  console.log(`A->m${i}`, just(165, A165, m));
  console.log(`m${i}->B`, just(165, m, B165));
}
