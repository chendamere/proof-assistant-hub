import fs from 'fs';
import { stepsFor, fingerprint, ensure } from './ch18-lab';

const text = fs.readFileSync('src/data/theorems/Recursive_Function_Rc.tex', 'utf8');
const stmts: number[] = [];
const re = /\\\[[^\]]*?\\Rq[^\]]*?\\\]/g;
let m: RegExpExecArray | null;
while ((m = re.exec(text))) stmts.push(m.index);
const s = stmts[51]!;
const e = stmts[52] ?? text.length;
const reg = text.slice(s, e);
console.log('thm52 region len', e - s);
console.log('head', reg.slice(0, 300).replace(/\r?\n/g, ' | '));
const begins = [...reg.matchAll(/\\begin\{math\}/g)].map((x) => x.index);
const ends = [...reg.matchAll(/\\end\{math\}/g)].map((x) => x.index);
console.log('begins', begins, 'ends', ends);
console.log(
  'premises',
  [...reg.matchAll(/premise \\; [12]:/g)].map((x) => `${x.index}:${x[0]}`)
);
const steps = stepsFor(52, 'then', 0);
console.log('thenlen', steps.length);
console.log('k67', ensure(steps[67]!));
console.log('fp67', fingerprint(steps[67]!));

// Simulate chunk fps around 67
const blockStart = s + begins[0]!;
const blockEnd = s + ends[0]!;
const block = text.slice(blockStart, blockEnd);
const p2rel = block.search(/premise \\; 2:/);
const pFrom = blockStart + p2rel;
const pTo = blockEnd - '\\end{math}'.length;
const sub = text.slice(pFrom, pTo);
const RQ = /\\Rq(?:\s*\\sim)?/g;
const cuts: number[] = [];
RQ.lastIndex = 0;
while ((m = RQ.exec(sub))) cuts.push(m.index);
console.log('cuts', cuts.length);
const prelude = /premise \\; [12]:\s*\\\\|\\Ri\s*\\+/g;
let prev = 0;
const fps: string[] = [];
for (let i = 0; i <= cuts.length; i++) {
  const endIdx = i < cuts.length ? cuts[i]! : sub.length;
  let raw = sub.slice(prev, endIdx);
  const lastPre = [...raw.matchAll(prelude)].pop();
  if (lastPre) raw = raw.slice(lastPre.index! + lastPre[0].length);
  fps.push(fingerprint(raw.replace(/\\{2,}/g, ' ').replace(/\\Ri\b/g, ' ')));
  if (i < cuts.length) {
    const mm = /\\Rq(?:\s*\\sim)?/.exec(sub.slice(cuts[i]!))!;
    prev = cuts[i]! + mm[0].length;
  }
}
console.log('chunk count', fps.length);
const target = fingerprint(steps[67]!);
const hits = fps.map((fp, i) => (fp === target ? i : -1)).filter((i) => i >= 0);
console.log('hits for k67', hits);
console.log('chunk66', fps[66]?.slice(0, 120));
console.log('chunk67', fps[67]?.slice(0, 120));
console.log('want   ', target.slice(0, 120));
