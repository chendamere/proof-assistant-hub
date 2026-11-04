import { stepsFor, hypFor, just } from "./ch20-lab";
import fs from "fs";
const t = parseInt(process.argv[2]!,10);
const ind = JSON.parse(fs.readFileSync("public/induction-display.json","utf8")).proofs;
const has = Object.keys(ind).some(k=>k.startsWith(`Rules_of_Number_More_Less_Than::${t}::`));
const parts = has?["base","then"]:["flat"];
let bad=0, total=0;
for (const part of parts){ const s=stepsFor(t,part); const hyp=part==="flat"?null:hypFor(t,0);
 for(let i=0;i<s.length-1;i++){ total++; const j=just(t,s[i]!,s[i+1]!,hyp); if(!j){bad++; console.log("FAIL",part,i);} else if (j.includes(`-${t-2}-`)) console.log("SELF-USE",part,i,j); }}
console.log(`thm ${t}: total=${total} fail=${bad}`);
