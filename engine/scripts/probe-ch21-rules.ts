import { theorems } from "../../src/data/theorems";
const re = new RegExp(process.argv[2] ?? "assign-operator-temp-space");
for (const r of theorems) {
  if (re.test(r.id)) console.log(r.id, "|", r.leftSide, "=>", r.rightSide);
}
