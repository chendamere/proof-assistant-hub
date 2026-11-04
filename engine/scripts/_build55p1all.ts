/**
 * Complete verified thm55 proof1 then path; write JSON + TeX snippet.
 */
import fs from 'fs';
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);
const path: string[] = [];

function atoms(s: string): string[] {
  const t = fingerprint(s).replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of t) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(a: string[]) {
  return ensure(a.join(', '));
}
function step(e: string, note = '') {
  const ee = ensure(e);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, ee, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1, note);
      console.log(' L', fingerprint(path[path.length - 1]!));
      console.log(' R', fingerprint(ee));
      const a = atoms(path[path.length - 1]!);
      for (let i = 0; i < a.length - 1; i++) {
        const b = a.slice();
        [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
        const c = join(b);
        const jj = just(THM, path[path.length - 1]!, c, hyp);
        if (jj) console.log('  adj', jj, fingerprint(c));
      }
      throw new Error('bad@' + (path.length - 1));
    }
    if (path.length < 5 || note) console.log(`${path.length - 1}->${path.length}: ${j}${note ? ' // ' + note : ''}`);
  }
  path.push(fingerprint(ee));
}

const all = [
  // open
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),',
  // unfold + nPu left
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  // park Cpo(r1) left + rcpo-8
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), Cpo(r_2), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), i \\nPc r_2, r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  // In/iOn left past P
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\On, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  // nsiin prep + hyp
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  // reverse to fold prep
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  // park nPc left of unfold, fold
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), i \\nPc r_2, r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Rcpo(i;r_1), Cpo(r_2),',
  // close dance
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
];

for (const s of all) step(s);
console.log('n=', path.length, 'last=', path[path.length - 1]);
let fails = 0;
for (let i = 0; i < path.length - 1; i++) {
  if (!just(THM, path[i]!, path[i + 1]!, hyp)) {
    fails++;
    console.log('VERIFY FAIL', i);
  }
}
console.log(fails === 0 ? 'PATH OK' : 'fails=' + fails);
fs.writeFileSync('engine/scripts/_path55p1.json', JSON.stringify(path, null, 2));

// Emit TeX then-block body (first step without Rq, rest with Rq)
function toTex(fp: string): string {
  // fingerprint uses compact form; expand lightly for TeX readability
  return fp
    .replace(/^,/, ', ')
    .replace(/,$/, ',')
    .replace(/,/g, ', ')
    .replace(/, $/, ',')
    .replace(/\s+/g, ' ')
    .replace(/^, /, ',');
}
const lines: string[] = [];
lines.push(path[0]!.replace(/^,/, ', ').replace(/,/g, ', ').replace(/\s+/g, ' ').trim().replace(/^,/, ', ') + '\\\\');
// cleaner: use original-ish spacing from ensure without fingerprint collapse
function nice(s: string) {
  return ensure(s)
    .replace(/\\nPu/g, '\\nPu')
    .replace(/,/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/^, /, ',')
    .replace(/, $/, ',');
}
// Actually write from `all` array which has nice spacing
const texLines = all.map((s, i) => {
  const body = s.replace(/\s+/g, ' ').trim();
  if (i === 0) return body + '\\\\';
  return '\\Rq' + body + ' \\\\';
});
fs.writeFileSync('engine/scripts/_path55p1.texsnippet', texLines.join('\n') + '\n');
console.log('wrote snippet, lines', texLines.length);
