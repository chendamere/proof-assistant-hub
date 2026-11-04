/**
 * Splice cleared 132→133 mid-path into induction-display, sync TeX, re-extract.
 */
import fs from 'fs';
import { execSync } from 'child_process';
import { fingerprint as fp, dumpFails, checkPath, hypFor, stepsFor } from './ch27-lab';

const TEX_PATH = 'src/data/theorems/Recursive_Function_Rcpo.tex';
const IND_PATH = 'public/induction-display.json';
const BAK_PATH = 'engine/scripts/ch27-80-83-backup.json';
const PATH_JSON = 'engine/scripts/ch27-81-then1-f132-path.json';

function fmtBody(s: string) {
  return fp(s).replace(/^,/, '').replace(/,$/, '');
}

function syncThen81p1(steps: string[]) {
  const re = /Rcpo\(i;r\), Rcpo\(r_1;r\), r_1 \\Os, &Tm\(r_\{10\}\), \\Rq[\s\S]*?induction\s*\\;\s*proof:/;
  let tex = fs.readFileSync(TEX_PATH, 'utf8');
  const m = tex.match(re);
  if (!m || m.index == null) throw new Error('TeX anchor miss 81:1');
  const indStart = m.index + m[0].length;
  const mathBegin = tex.indexOf('\\begin{math}', indStart);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  if (p2 < 0 || concl < 0) throw new Error('premise/concl miss');
  const afterP2 = body.indexOf('\n', p2) + 1;
  const hypRegion = body.slice(afterP2, concl);
  const ri = hypRegion.search(/\\Ri\b/);
  if (ri < 0) throw new Error('Ri miss');
  const riLineEnd = hypRegion.indexOf('\n', ri);
  const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
  const rqLines = steps
    .map((s) => `\\Rq,${fmtBody(s)},\\\\`)
    .join('\n');
  body = body.slice(0, afterP2) + hypHeader + '\n' + rqLines + '\n' + body.slice(concl);
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX_PATH, tex);
  console.log('TeX synced then steps', steps.length);
}

const midPath: string[] = JSON.parse(fs.readFileSync(PATH_JSON, 'utf8'));
const hyp = hypFor(81, 1);
const failAt = checkPath(81, midPath, false, hyp);
if (failAt >= 0) {
  console.error('path broken at', failAt);
  process.exit(1);
}
console.log('path OK', midPath.length, 'hops', midPath.length - 1);

const ind = JSON.parse(fs.readFileSync(IND_PATH, 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::81::'));
if (!key) throw new Error('no key');
const then = ind.proofs[key][1].then as string[];
const L = fp(then[132]!);
const R = fp(then[133]!);
if (fp(midPath[0]!) !== L || fp(midPath[midPath.length - 1]!) !== R) {
  console.error('endpoint mismatch');
  console.error('L', L);
  console.error('P0', fp(midPath[0]!));
  console.error('R', R);
  console.error('Pend', fp(midPath[midPath.length - 1]!));
  process.exit(1);
}

const newThen = [...then.slice(0, 132), ...midPath, ...then.slice(134)];
ind.proofs[key][1].then = newThen;
fs.writeFileSync(IND_PATH, JSON.stringify(ind));
console.log('induction-display then len', then.length, '->', newThen.length);

// backup
const bak = JSON.parse(fs.readFileSync(BAK_PATH, 'utf8'));
bak['81:1:then'] = newThen;
fs.writeFileSync(BAK_PATH, JSON.stringify(bak));
console.log('backup updated');

syncThen81p1(newThen);

console.log('re-extracting...');
execSync('npm run extract-theorems', { stdio: 'inherit' });

console.log('\n=== dumpFails after apply ===');
dumpFails(81, 'then', 1);
