import { ensure, just, stepsFor } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

for (const [thm, hop] of [
  [164, 5],
  [165, 6],
] as const) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log("===", thm, hop, "===");
  console.log("A", A);
  console.log("B", B);
  console.log("just", just(thm, A, B), "der", matchesDerivedBbTransition(A, B));
}

const s164 = stepsFor(164, "flat");
const a164 = ensure(s164[5]!);
const b164 = ensure(s164[6]!);
const m164 = [
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\nPu,i \\Oc i_0,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",j \\Pu,i \\nPu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j\\Ps j_0,j \\Pu,i_0 \\Os,j_0 \\Os,"),
];
console.log("---164---");
for (let i = 0; i < m164.length; i++) {
  console.log(`A->m${i}`, just(164, a164, m164[i]!));
  console.log(`m${i}->B`, just(164, m164[i]!, b164));
}

const s165 = stepsFor(165, "flat");
const a165 = ensure(s165[6]!);
const b165 = ensure(s165[7]!);
console.log("---165 A/B already printed; try reorder mids---");
const m165 = [
  // move nPu past On toward Oc
  ensure(
    ",i \\nPu,j \\nPu,i \\Oc i_1,j \\Oc j_1,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
];
for (let i = 0; i < m165.length; i++) {
  console.log(`A->m${i}`, just(165, a165, m165[i]!));
  console.log(`m${i}->B`, just(165, m165[i]!, b165));
}
