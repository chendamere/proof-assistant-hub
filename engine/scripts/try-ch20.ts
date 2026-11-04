import fs from "fs";
import { ensure, just, hypFor } from "./ch20-lab";
// usage: tsx try.ts <thm> <file> [hypThm]   file: lines = path; blank/`#` ignored. `hyp:` line sets hyp "L => R"
const t = parseInt(process.argv[2]!,10);
const lines = fs.readFileSync(process.argv[3]!,"utf8").split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith("#"));
let hyp: any = null;
const path: string[] = [];
for (const l of lines) { if (l.startsWith("hyp:")) { const [a,b]=l.slice(4).split("=>"); hyp={leftSide:ensure(a!),rightSide:ensure(b!)}; } else path.push(l); }
for (let i=0;i<path.length-1;i++){ const j=just(t,path[i]!,path[i+1]!,hyp); console.log(`${i}->${i+1} ${j??"FAIL"}`); if(!j) console.log("  A "+path[i]+"\n  B "+path[i+1]); }
