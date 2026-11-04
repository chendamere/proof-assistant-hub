import fs from "fs";
const thm = process.argv[2]!; const file = process.argv[3]!;
const lines = fs.readFileSync(file,"utf8").split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith("#")&&!l.startsWith("hyp:"));
const p = `engine/scripts/manual20-${thm}.json`;
const m = fs.existsSync(p)? JSON.parse(fs.readFileSync(p,"utf8")):{};
m[lines[0]+" => "+lines[lines.length-1]] = lines.slice(1,-1);
fs.writeFileSync(p, JSON.stringify(m,null,1)); console.log("saved", Object.keys(m).length);
