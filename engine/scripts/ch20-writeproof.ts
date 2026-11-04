import fs from "fs";
// usage: tsx engine/scripts/ch20-writeproof.ts <thm> <states.json>
const TEX = "src/data/theorems/Rules_of_Number_More_Less_Than.tex";
const thm = +process.argv[2]!;
const states: string[] = JSON.parse(fs.readFileSync(process.argv[3]!, "utf8"));
const text = fs.readFileSync(TEX, "utf8");
const eol = text.includes("\r\n") ? "\r\n" : "\n";
const lines = text.split(/\r?\n/);
const stmt: number[] = [];
lines.forEach((l, i) => { if (/^\s*\\\[/.test(l)) stmt.push(i); });
const s0 = stmt[thm - 2]!;
let b0 = -1, b1 = -1;
for (let i = s0; i < lines.length; i++) { if (b0 < 0 && /\\begin\{math\}/.test(lines[i]!)) b0 = i; if (b0 >= 0 && /\\end\{math\}/.test(lines[i]!)) { b1 = i; break; } }
console.log("statement:", lines[s0]);
const body = states.map((s, k) => (k === 0 ? s : "\\Rq" + s) + (k + 1 < states.length ? "\\\\\\\\" : ""));
lines.splice(b0 + 1, b1 - b0 - 1, ...body);
fs.writeFileSync(TEX, lines.join(eol));
console.log("replaced", b1 - b0 - 1, "lines with", body.length);
