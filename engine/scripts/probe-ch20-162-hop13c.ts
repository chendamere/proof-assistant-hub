import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";
import {
  matchesDerivedBbTransition,
  matchesCreateCopyThroughOr,
} from "../src/inferenceRules/caseFocus";

const s = stepsFor(162, "flat");
const A = ensure(s[13]!);
const B = ensure(s[14]!);

const m1 = ensure(
  // drop i_0 Ps j_0 beside Or (identical-5)
  ",\\Bb{i \\Ps j}{,i \\Ps j,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Or,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m2 = ensure(
  // drop Rc beside Or
  ",\\Bb{i \\Ps j}{,i \\Ps j,i \\Oc i_0,j \\Oc j_0,\\Or,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m3 = ensure(
  // create-copy through Or
  ",\\Bb{i \\Ps j}{,i \\Ps j,\\Or,}{,i \\Pnm j,},"
);
const m4 = ensure(",\\Bb{i \\Ps j}{,\\Or,}{,i \\Pnm j,},");

const chain = [A, m1, m2, m3, m4, B];
for (let i = 0; i < chain.length - 1; i++) {
  const L = chain[i]!;
  const R = chain[i + 1]!;
  console.log(
    `${i}->${i + 1}`,
    just(162, L, R),
    "cc",
    matchesCreateCopyThroughOr(L, R),
    "der",
    matchesDerivedBbTransition(L, R)
  );
}

// Does rc-11 work nested when Or is adjacent?
console.log(
  "rc nested bare",
  just(
    162,
    ensure(",\\Bb{i \\Ps j}{,Rc(i_0; j_0),\\Or,}{,i \\Pnm j,},"),
    ensure(",\\Bb{i \\Ps j}{,\\Or,}{,i \\Pnm j,},")
  )
);
