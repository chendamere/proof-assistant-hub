import { theorems } from "../../src/data/theorems";
import { axioms } from "../../src/data/axioms";
import { definitions } from "../../src/data/definitions";
const re=new RegExp(process.argv[2]!);
const maxN = process.argv[3]? +process.argv[3]! : 1e9;
for (const t of [...axioms,...definitions,...theorems]) { const s=t.leftSide+" => "+t.rightSide; if(re.test(s)) { const m=t.id.match(/more-less-than-(\d+)-/); if(m && +m[1]>maxN) continue; console.log(t.id,"::",s);} }
