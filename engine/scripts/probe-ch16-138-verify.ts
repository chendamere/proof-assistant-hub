/** Verify all mid-paths in probe-ch16-138-paths.ts against the table endpoints and the checker (mirror of verify-all-chapters). */
import fs from 'fs';
import { checkInferenceRules } from '../src/inferenceRules';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import * as CF from '../src/inferenceRules/caseFocus';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { bookBody, fp, index, loadSteps, soft } from './probe-ch16-138-lib';
import { paths } from './probe-ch16-138-paths';

const only = process.argv.slice(2);
const steps = loadSteps();

function derivedWho(a: string, b: string): string[] {
  const out: string[] = [];
  for (const [name, fn] of Object.entries(CF)) {
    if (name === 'matchesDerivedBbTransition' || !name.startsWith('matches')) continue;
    try {
      if ((fn as (l: string, r: string) => boolean)(a, b)) out.push(name);
    } catch {
      /* ignore */
    }
  }
  return out;
}

/** Same as verify-all-chapters hop check, on raw strings; SELF theorem already excluded from index. */
function hop(left: string, right: string): { lib: string[]; derived: string[] } {
  const lib: string[] = [];
  for (const rule of getRulesForTransition(index, left, right)) {
    const r = checkInferenceRules(left, right, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) lib.push(rule.id);
  }
  const derived = CF.matchesDerivedBbTransition(left, right) ? derivedWho(left, right) : [];
  return { lib, derived };
}

const report: Record<string, unknown> = {};
let allOk = true;
for (const [name, p] of Object.entries(paths)) {
  if (only.length && !only.includes(name)) continue;
  const k = p.fail;
  const book = p.states.map(bookBody);
  const okL = fp(book[0]!) === fp(steps[k]!);
  const okR = fp(book[book.length - 1]!) === fp(steps[k + 1]!);
  // use the raw table strings for the endpoints
  const seq = [...book];
  seq[0] = steps[k]!;
  seq[seq.length - 1] = steps[k + 1]!;
  console.log(`\n=== ${name}: s${k} -> s${k + 1}  (endpoints match table: L=${okL} R=${okR}) ===`);
  console.log(`    ${p.note}`);
  const hops: string[] = [];
  let ok = okL && okR;
  for (let i = 0; i + 1 < seq.length; i++) {
    const a = seq[i]!;
    const b = seq[i + 1]!;
    if (normalizeSpacing(a) === normalizeSpacing(b)) {
      console.log(`  h${i}: IDENTITY (no-op!)`);
      hops.push('IDENTITY');
      ok = false;
      continue;
    }
    const { lib, derived } = hop(a, b);
    const label = lib.length ? lib[0]! : derived.length ? `DERIVED:${derived.join('+')}` : null;
    const extra = lib.length > 1 ? ` (+${lib.slice(1).join(', ')})` : '';
    const dnote = lib.length && derived.length ? ` [also derived: ${derived.join('+')}]` : '';
    console.log(`  h${i}: ${label ?? 'FAIL' + (soft(a, b) ? ' [soft only]' : '')}${extra}${dnote}`);
    hops.push(label ?? 'FAIL');
    if (!label) ok = false;
  }
  console.log(`  => ${ok ? 'OK' : 'NOT OK'}`);
  allOk &&= ok;
  report[name] = { fail: k, ok, hops, mids: book.slice(1, -1) };
}
fs.writeFileSync('engine/scripts/out/probe-138-mids.json', JSON.stringify(report, null, 1));
console.log(allOk ? '\nALL PATHS OK' : '\nSOME PATHS FAILED');
