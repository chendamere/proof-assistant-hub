import { ensure, just, fingerprint, indexFor } from "./ch20-lab";
import { checkInferenceRules } from "../src/inferenceRules";
import { getRulesForTransition } from "../src/inferenceRules/ruleIndex";
import { theorems } from "../../src/data/theorems";

const null54 = theorems.find((t) => t.id.includes("null-comparison-54"));
console.log("null54", null54?.id, null54?.leftSide, "⟺", null54?.rightSide);

const simpleL = ensure(",\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},");
const simpleR = ensure(",\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},");
console.log("simple just", just(162, simpleL, simpleR));
console.log("simple rev", just(162, simpleR, simpleL));

const m0 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m2 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

if (null54) {
  const index = indexFor(162);
  for (const [label, A, B] of [
    ["simple", simpleR, simpleL],
    ["nested", m0, m2],
  ] as const) {
    const r = checkInferenceRules(A, B, null54.leftSide, null54.rightSide, {
      dagCache: index.dagCache,
    });
    console.log(label, "direct null54", r.match, r.matchPosition?.instantiatedPatternLeft?.slice(0, 80));
    const r2 = checkInferenceRules(A, B, null54.rightSide, null54.leftSide, {
      dagCache: index.dagCache,
    });
    console.log(label, "rev null54", r2.match);
  }
}

// Also list matching rule ids for simple
const index = indexFor(162);
const rules = getRulesForTransition(index, simpleR, simpleL);
console.log(
  "candidate rules",
  rules.slice(0, 15).map((r) => r.id)
);
for (const rule of rules.slice(0, 30)) {
  const r = checkInferenceRules(simpleR, simpleL, rule.leftSide, rule.rightSide, {
    dagCache: index.dagCache,
  });
  if (r.match) console.log("HIT", rule.id);
}
