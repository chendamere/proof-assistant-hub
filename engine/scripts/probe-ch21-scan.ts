import { stepsFor, checkPath, ensure, just } from "./ch21-lab";
import { matchesDerivedBbTransition } from "../src/inferenceRules/caseFocus";

for (const thm of [31, 46, 49, 52, 53, 58, 59]) {
  try {
    const s = stepsFor(thm, "flat");
    const h = checkPath(thm, s, null, false);
    console.log(thm, "n", s.length, "failAt", h);
    if (h >= 0) {
      const A = ensure(s[h]!);
      const B = ensure(s[h + 1]!);
      console.log("  A", A);
      console.log("  B", B);
      console.log("  just", just(thm, A, B), "der", matchesDerivedBbTransition(A, B));
    }
  } catch (e: any) {
    console.log(thm, "ERR", e.message);
  }
}
