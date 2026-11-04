import { stepsFor, hypFor, ensure, just } from "./ch20-lab";
const t = parseInt(process.argv[2]!,10);
const part = process.argv[3] ?? "flat";
const s = stepsFor(t,part);
const hyp = part==="flat"?null:hypFor(t,0);
console.log("hyp", JSON.stringify(hyp));
for (let i=0;i<s.length-1;i++) {
  const t0=Date.now();
  const j = just(t,s[i]!,s[i+1]!,hyp);
  console.log(`${i}->${i+1}: ${j??"FAIL"} (${Date.now()-t0}ms)`);
  if(!j){ console.log(` A ${s[i]!.trim()}\n B ${s[i+1]!.trim()}`); }
}
