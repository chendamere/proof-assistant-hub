import { ensure, stepsFor, just, fingerprint } from "./ch20-lab";
import {
  matchesDerivedBbTransition,
  matchesNpuIntoPuBbArms,
} from "../src/inferenceRules/caseFocus";

const s = stepsFor(162, "flat");
for (const i of [6, 13]) {
  const A = ensure(s[i]);
  const B = ensure(s[i + 1]);
  console.log("=== hop", i, "===");
  console.log("A", A);
  console.log("B", B);
  console.log("fp", fingerprint(A) === fingerprint(B));
  console.log("der", matchesDerivedBbTransition(A, B));
  console.log("npu", matchesNpuIntoPuBbArms(A, B));
  console.log("just", just(162, A, B));
}
