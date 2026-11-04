import { ensure, just, stepsFor, fingerprint } from "./ch20-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

function dump(thm: number, hop: number) {
  const s = stepsFor(thm, "flat");
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log(`=== ${thm} hop ${hop}/${s.length - 1} ===`);
  console.log("A", A);
  console.log("B", B);
  console.log("just", just(thm, A, B), "der", matchesDerivedBbTransition(A, B));
}

dump(163, 7);
dump(164, 3);
dump(165, 3);
