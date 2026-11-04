import { ensure, just, indexFor } from "./ch20-lab";
import { checkInferenceRules } from "../src/inferenceRules";
import { getRulesForTransition } from "../src/inferenceRules/ruleIndex";
import { theorems } from "../../src/data/theorems";

const null53 = theorems.find((t) => t.id === "theorems-of-node-null-comparison-53-bifiu")!;
const m0 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m2 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

const index = indexFor(162);
const rules = getRulesForTransition(index, m0, m2);
console.log("n candidates", rules.length);
console.log(
  "has53",
  rules.some((r) => r.id.includes("53-bifiu"))
);
const hit53 = rules.filter((r) => r.id.includes("null-comparison-53"));
console.log(
  "53s",
  hit53.map((r) => r.id)
);

const r = checkInferenceRules(m0, m2, null53.leftSide, null53.rightSide, {
  dagCache: index.dagCache,
});
const r2 = checkInferenceRules(m0, m2, null53.rightSide, null53.leftSide, {
  dagCache: index.dagCache,
});
console.log("direct", r.match, "rev", r2.match);

// Try with if() form
const m0if = m0.replace("\\Bb{i_0 \\Pu}", "\\Bb{if(i_0 \\Pu)}");
const m2if = m2.replace("\\Bb{i_0 \\Pu}", "\\Bb{if(i_0 \\Pu)}");
console.log("if just", just(162, m0if, m2if));
const r3 = checkInferenceRules(m0if, m2if, null53.rightSide, null53.leftSide, {
  dagCache: index.dagCache,
});
console.log("if rev", r3.match);

// Extract just the inner Bb transition
const innerL = ensure(",\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},");
const innerR = ensure(",\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},");
console.log("inner just", just(162, innerL, innerR));
const r4 = checkInferenceRules(innerL, innerR, null53.rightSide, null53.leftSide, {
  dagCache: index.dagCache,
});
console.log("inner rev", r4.match, r4.matchPosition);
