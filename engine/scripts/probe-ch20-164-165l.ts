import { ensure, just, stepsFor, checkPath } from "./ch20-lab";

for (const [thm, hop] of [
  [164, 17],
  [165, 17],
] as const) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log("===", thm, hop, "/", s.length - 1, "===");
  console.log("A", A);
  console.log("B", B);
  console.log("just", just(thm, A, B));
}

const A164 = ensure(stepsFor(164, "flat")[17]!);
const B164 = ensure(stepsFor(164, "flat")[18]!);
// after Rc add: maybe drop j Ps or fold to Pnm
const m164 = [
  ensure(",j \\Pu,i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,j \\Pu,"),
  ensure(",j \\Pu,i \\Pnm j,"),
];
console.log("---164---");
for (let i = 0; i < m164.length; i++) {
  console.log(`A->m${i}`, just(164, A164, m164[i]!));
  console.log(`m${i}->B`, just(164, m164[i]!, B164));
}

const A165 = ensure(stepsFor(165, "flat")[17]!);
const B165 = ensure(stepsFor(165, "flat")[18]!);
console.log("---165 A/B above; try common splits---");
// Print a few item-diff style guesses after seeing A/B
