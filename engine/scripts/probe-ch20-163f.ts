import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

function dump(thm: number, hop: number) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log(`=== ${thm} hop ${hop} ===`);
  console.log("A", A);
  console.log("B", B);
  console.log("fp", fingerprint(A) === fingerprint(B));
  console.log("der", matchesDerivedBbTransition(A, B));
  console.log("just", just(thm, A, B));
}

dump(163, 4);
dump(164, 0);
dump(165, 1);
