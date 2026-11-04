import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";
import {
  matchesDerivedBbTransition,
  matchesCreateCopyThroughOr,
} from "../src/inferenceRules/caseFocus";

const s = stepsFor(162, "flat");
const A = ensure(s[13]!);
const B = ensure(s[14]!);
console.log("A", A);
console.log("B", B);

const chain = [
  A,
  // drop Rc beside Or
  ensure(
    ",\\Bb{i \\Ps j}{,i \\Ps j,i \\Oc i_0,j \\Oc j_0,i_0 \\Ps j_0,\\Or,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
  ),
  // drop i_0 Ps j_0 beside Or
  ensure(
    ",\\Bb{i \\Ps j}{,i \\Ps j,i \\Oc i_0,j \\Oc j_0,\\Or,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
  ),
  // create-copy through Or
  ensure(",\\Bb{i \\Ps j}{,i \\Ps j,\\Or,}{,i \\Pnm j,},"),
  // identical-5 absorb Ps
  ensure(",\\Bb{i \\Ps j}{,\\Or,}{,i \\Pnm j,},"),
  B,
];

for (let i = 0; i < chain.length - 1; i++) {
  const L = chain[i]!;
  const R = chain[i + 1]!;
  const j = just(162, L, R);
  const der = matchesDerivedBbTransition(L, R);
  const cc = matchesCreateCopyThroughOr(L, R);
  console.log(`${i}->${i + 1}`, { j, der, cc, fp: fingerprint(L) === fingerprint(R) });
}

// Also try CreateCopyThroughOr with Ps still there (helper absorbs Ps before Or)
const withPs = ensure(
  ",\\Bb{i \\Ps j}{,i \\Ps j,i \\Oc i_0,j \\Oc j_0,i_0 \\Ps j_0,\\Or,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const afterCc = ensure(",\\Bb{i \\Ps j}{,i \\Ps j,\\Or,}{,i \\Pnm j,},");
console.log("cc with Ps", just(162, withPs, afterCc), matchesCreateCopyThroughOr(withPs, afterCc));

// Top-level create-copy shape
const topL = ensure(",i \\Ps j,i \\Oc i_0,j \\Oc j_0,i_0 \\Ps j_0,\\Or,i_0 \\Os,j_0 \\Os,");
const topR = ensure(",i \\Ps j,\\Or,");
console.log("top cc", just(162, topL, topR), matchesCreateCopyThroughOr(topL, topR));
