import { ensure, just, stepsFor } from "./ch20-lab";
import { checkInferenceRules } from "../src/inferenceRules";
import { theorems } from "../../src/data/theorems";
import { indexFor } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[37]!);
const B = ensure(stepsFor(165, "flat")[38]!);
const r81 = theorems.find((t) => t.id.includes("identical-node-comparison-81"))!;
console.log(r81.id, r81.leftSide, r81.rightSide);
const idx = indexFor(165);
const r = checkInferenceRules(A, B, r81.leftSide, r81.rightSide, { dagCache: idx.dagCache });
console.log("81 match", r.match, r.matchPosition?.description);
const r2 = checkInferenceRules(A, B, r81.rightSide, r81.leftSide, { dagCache: idx.dagCache });
console.log("81 rev", r2.match);

// Tiny
console.log(
  "tiny",
  just(165, ensure(",i_1 \\Ps i_0,i_0 \\nPu,"), ensure(",i_1 \\Ps i_0,i_1 \\nPu,"))
);
console.log(
  "with extra i1 nPu",
  just(
    165,
    ensure(",i_1 \\nPu,i_1 \\Ps i_0,i_0 \\nPu,"),
    ensure(",i_1 \\nPu,i_1 \\Ps i_0,i_1 \\nPu,")
  )
);
