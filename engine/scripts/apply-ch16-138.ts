/**
 * Insert mid-paths for Rules_of_Relationship_of_Subnode::138 from probe-138-mids.json.
 */
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { bookBody, fp, loadSteps } from './probe-ch16-138-lib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../..');
const texPath = path.join(root, 'src/data/theorems/Rules_of_Relationship_of_Subnode.tex');
const report = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'out/probe-138-mids.json'), 'utf8')
) as Record<string, { fail: number; mids: string[]; ok: boolean }>;

const steps = loadSteps();
const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);

function findAnchor(want: string): number {
  const wantFp = fp(want);
  for (let i = 0; i < lines.length; i++) {
    if (!/\\Rq/.test(lines[i]!) && !(i > 0 && /^,/.test(lines[i]!.trim()) && /begin\{math\}/.test(lines[i - 1] ?? ''))) {
      if (!/\\Rq/.test(lines[i]!)) continue;
    }
    if (!/\\Rq/.test(lines[i]!)) continue;
    const buf: string[] = [];
    let jn = i;
    while (jn < lines.length) {
      const l = lines[jn]!;
      if (jn > i && (/\\bigskip|\\end\{math\}|^proof:/i.test(l.trim()) || /\\Rq/.test(l))) break;
      buf.push(l.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, ''));
      const continues = /\\+\s*$/.test(l);
      jn++;
      if (!continues) break;
      if (jn < lines.length && /\\Rq/.test(lines[jn]!)) break;
    }
    if (fp(buf.join(' ')) === wantFp) return jn - 1;
  }
  return -1;
}

type Plan = { end: number; insert: string[]; label: string; fail: number };
const planned: Plan[] = [];

for (const [name, p] of Object.entries(report)) {
  if (!p.ok || !p.mids.length) {
    console.log('skip', name, 'ok=', p.ok, 'mids=', p.mids.length);
    continue;
  }
  const after = steps[p.fail]!;
  const end = findAnchor(after);
  if (end < 0) throw new Error(`anchor missing ${name} step ${p.fail}: ${fp(after).slice(0, 100)}`);
  const trail = (lines[end]!.match(/(\\+)\s*$/) || ['', '\\\\\\\\'])[1]!;
  const insert = p.mids.map((m) => {
    let body = bookBody(m);
    // restore display if() on common Bb conditions in this proof
    body = body
      .replace(/\\Bb\{t \\Pu\}/g, '\\Bb{if(t \\Pu)}')
      .replace(/\\Bb\{n \\Pu\}/g, '\\Bb{if(n \\Pu)}')
      .replace(/\\Bb\{m \\Pc j\}/g, '\\Bb{if(m \\Pc j)}')
      .replace(/\\Bb\{m \\Pc m_1\}/g, '\\Bb{if(m \\Pc m_1)}')
      .replace(/\\Bb\{m \\Ps m_1\}/g, '\\Bb{if(m \\Ps m_1)}')
      .replace(/\\Bb\{t \\Ps i\}/g, '\\Bb{if(t \\Ps i)}')
      .replace(/\\Bb\{i \\Ps t\}/g, '\\Bb{if(i \\Ps t)}');
    return `\\Rq${body}${trail}`;
  });
  planned.push({ end, insert, label: name, fail: p.fail });
  console.log('plan', name, 'after step', p.fail, 'line', end + 1, 'mids', insert.length);
}

for (const p of [...planned].sort((a, b) => b.end - a.end)) {
  lines.splice(p.end + 1, 0, ...p.insert);
  console.log('inserted', p.insert.length, p.label, 'after L', p.end);
}

fs.writeFileSync(texPath, lines.join('\n'));
execSync('node scripts/extract-proof-steps.js', { cwd: root, stdio: 'inherit' });
console.log('done');
