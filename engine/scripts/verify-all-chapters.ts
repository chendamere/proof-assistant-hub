/**
 * Verify every proof in book order.
 *
 * A theorem is complete only when each step, and each link between the proof and
 * the statement, is justified by a chain of rules that come before it. A theorem
 * whose own proof is incomplete cannot be used by later proofs.
 *
 * Writes engine/scripts/out/proof-step-failures.jsonl and, for a full run,
 * public/proof-status.json.
 *
 * Usage: npx tsx engine/scripts/verify-all-chapters.ts [--chapter=NAME] [--num=N,M] [--ms=1500] [--out=FILE]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { keyPosition, rulePosition } from '../../src/data/rulePosition';
import { certKey, setCertificates, type Certificates } from '../src/strict/chain';
import { parse } from '../src/strict/syntax';
import { checkProof, obligations, schemasBefore, type InductionProof, type InductionSchema, type ProofStatusFile } from '../src/strict/proof';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const onlyChapter = arg('chapter')?.split(',');
const onlyNums = arg('num')?.split(',');
const ms = Number(arg('ms') ?? 1500);
const full = !onlyChapter && !onlyNums;
const failPath = path.resolve(arg('out') ?? path.join(root, 'engine/scripts/out/proof-step-failures.jsonl'));
const statusPath = path.join(root, 'public/proof-status.json');
fs.mkdirSync(path.dirname(failPath), { recursive: true });
fs.writeFileSync(failPath, '');

const table = JSON.parse(fs.readFileSync(path.join(root, 'proof-steps-table.json'), 'utf8')) as Record<string, string[]>;
const ind = JSON.parse(fs.readFileSync(path.join(root, 'public/induction-display.json'), 'utf8')) as {
  schemas: InductionSchema[];
  proofs: Record<string, InductionProof[]>;
};

const rules = [
  ...[...axioms, ...definitions].map((r) => ({ ...r, pos: -1 })),
  ...theorems.map((r) => ({ id: r.id, leftSide: r.leftSide, rightSide: r.rightSide, pos: rulePosition(r.id) })),
].sort((a, b) => a.pos - b.pos);
const idAt = new Map(rules.map((r) => [r.pos, r.id]));

// Chains found earlier are replayed link by link; new ones are added for next time.
const certPath = path.join(root, 'public/proof-chains.json');
const certs: Certificates = fs.existsSync(certPath) ? JSON.parse(fs.readFileSync(certPath, 'utf8')) : {};
setCertificates(certs);

const status: ProofStatusFile = { complete: [], incomplete: {} };
const incomplete = new Set<string>();
// A partial run relies on the last full run for theorems in other chapters.
if (!full && fs.existsSync(statusPath)) {
  const prev = JSON.parse(fs.readFileSync(statusPath, 'utf8')) as ProofStatusFile;
  for (const k of Object.keys(prev.incomplete)) {
    const id = idAt.get(keyPosition(k));
    if (id) incomplete.add(id);
  }
}

const keys = Object.keys(table).sort((a, b) => keyPosition(a) - keyPosition(b));
const t0 = Date.now();
let passed = 0, failed = 0, skipped = 0, chapter = '';
let cOk = 0, cBad = 0;
const flush = () => {
  if (chapter) console.log(`CHAPTER ${chapter} complete=${cOk} incomplete=${cBad} elapsed=${((Date.now() - t0) / 1000).toFixed(0)}s`);
};

for (const key of keys) {
  const [file = '', num = '', ...rest] = key.split('::');
  if ((onlyChapter && !onlyChapter.includes(file)) || (onlyNums && !onlyNums.includes(num))) continue;
  if (file !== chapter) {
    flush();
    chapter = file;
    cOk = cBad = 0;
  }
  const pos = keyPosition(key);
  const obs = obligations(rest.join('::'), table[key] ?? [], ind.proofs[key], schemasBefore(ind.schemas, pos, keyPosition));
  if (!obs.length) {
    skipped++;
    continue;
  }
  const id = idAt.get(pos);
  if (id) incomplete.delete(id);
  const res = checkProof(obs, rules.filter((r) => r.pos < pos), incomplete, ms);
  const short = `${file}::${num}`;
  for (const { o, r } of res.results) {
    if (r.ok) {
      passed++;
      if (r.steps.length > 1) certs[certKey(parse(o.left)!, parse(o.right)!)] = r.steps.map((s) => [s.ruleId, s.result]);
      continue;
    }
    failed++;
    fs.appendFileSync(failPath, JSON.stringify({ key, step: o.step, part: o.part, reason: r.reason, left: o.left, right: o.right }) + '\n');
    console.log(`FAIL ${short} ${o.part}${o.step >= 0 ? ` step ${o.step}` : ''}: ${r.reason}\n  L ${o.left}\n  R ${o.right}`);
  }
  if (res.complete) {
    cOk++;
    status.complete.push(short);
  } else {
    cBad++;
    if (id) incomplete.add(id);
    status.incomplete[short] = res.results.filter((x) => !x.r.ok).length;
  }
}
flush();
if (full) {
  fs.writeFileSync(statusPath, JSON.stringify(status, null, 1));
  fs.writeFileSync(certPath, JSON.stringify(certs));
}
console.log(`\ntheorems complete=${status.complete.length} incomplete=${Object.keys(status.incomplete).length} withoutProof=${skipped}`);
console.log(`steps passed=${passed} failed=${failed} elapsed=${((Date.now() - t0) / 1000).toFixed(0)}s`);
process.exit(failed > 0 ? 1 : 0);
