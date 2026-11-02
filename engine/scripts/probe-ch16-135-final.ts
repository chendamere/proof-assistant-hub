/**
 * Mid-paths for failing hops of Rules_of_Relationship_of_Subnode ::135:: (rule id ...-133-ibjbifi).
 * Prior rules = pos < 135 minus the theorem itself. Run: npx tsx engine/scripts/probe-ch16-135-final.ts
 * Writes engine/scripts/out/ch16-135-mids.txt (TeX-ready \Rq lines, book spacing, if(...) display).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkInferenceRules } from '../src/inferenceRules';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { index, ensure } from './probe-ch16-135-lib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const bbm = (t: string, f: string) => `\\Bb{m \\Pc t}{,${t},}{,${f},}`;
const bbj = (t: string, f: string) => `\\Bb{j \\Pc t}{,${t},}{,${f},}`;
const Bm = bbm('\\Ot n', 'i \\Od n');
const Bj = bbj('\\Ot n', 'i \\Od n');

/** Book spacing + display if(...) like the TeX proofs. */
function book(e: string): string {
  const body = ensure(e).replace(/\\Bb\{([^{}]*)\}\{/g, '\\Bb{if($1)}{');
  return body.replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',').replace(/^,\s+/, ', ');
}
/** Same acceptance test as verify-all-chapters.ts (prior index, derived fallback). */
function hop(a: string, b: string): string {
  if (normalizeSpacing(a) === normalizeSpacing(b)) return 'identity';
  for (const rule of getRulesForTransition(index, a, b)) {
    const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return rule.id;
  }
  if (matchesDerivedBbTransition(a, b)) return 'DERIVED(matchesDerivedBbTransition)';
  return 'FAIL';
}

// recheck endpoints
const recheck = fs
  .readFileSync(path.join(__dirname, 'out/recheck-ch16.jsonl'), 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((l) => JSON.parse(l) as { key: string; step: number; left: string; right: string })
  .filter((r) => r.key.startsWith('Rules_of_Relationship_of_Subnode::135::'));
const rc = (step: number) => recheck.find((r) => r.step === step)!;

type Chain = { name: string; exprs: string[] };
const chains: Chain[] = [];

// ---- s0 / s1 (need `i \Ps j` -> `i \Pb j` in TeX step 1; see notes) ----
{
  const BBt =
    '\\Bb{i \\Pu}{,i \\Od n,}{,i \\Ob m,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,},' + Bn;
  const s0 = mk('i \\Pb j', '\\Bb{i \\Pb t}{,\\Tc c_1,}{,\\Tc c_2,}');
  const s1pb = mk('i \\Pb j') + BBt;
  const s2 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os') + BBt;
  chains.push({ name: 's0 (with s1 Ps->Pb)', exprs: [s0, s1pb] });
  chains.push({ name: 's1 (with s1 Ps->Pb)', exprs: [s1pb, s2] });
}

// ---- s6 ----
{
  const L = mk('i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\nPu', 'i \\Ob m', Bm, 'm \\Os', Bn);
  const M1 = mk('i \\Ob m_1', 'm_1 \\Pc j', 'i \\nPu', 'm_1 \\Os', 'i \\Ob m', Bm, 'm \\Os', Bn);
  const M2 = mk('i \\Ob m_1', 'i \\nPu', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', Bm, 'm \\Os', Bn);
  const M3 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', Bm, 'm \\Os', Bn);
  const M4 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'i \\Ob m', 'm_1 \\Os', Bm, 'm \\Os', Bn);
  const M5 = mk('i \\nPu', 'i \\Ob m_1', 'i \\Ob m', 'm_1 \\Pc j', 'm_1 \\Os', Bm, 'm \\Os', Bn);
  const pre = ['i \\nPu', 'i \\Ob m_1', 'i \\Ob m', 'm_1 \\Pc j'];
  const P1 = mk(...pre, bbm('m_1 \\Os,\\Ot n', 'm_1 \\Os,i \\Od n'), 'm \\Os', Bn);
  const P2 = mk(...pre, bbm('\\Ot n,m_1 \\Os', 'm_1 \\Os,i \\Od n'), 'm \\Os', Bn);
  const P3 = mk(...pre, bbm('\\Ot n,m_1 \\Os', 'i \\Od n,m_1 \\Os'), 'm \\Os', Bn);
  const R = mk(...pre, Bm, 'm_1 \\Os', 'm \\Os', Bn);
  chains.push({ name: 's6', exprs: [L, M1, M2, M3, M4, M5, P1, P2, P3, R] });
}

// ---- s12 ----
{
  const pre = ['i \\nPu', 'i \\Ob m_1'];
  const L = mk(...pre, 'i \\Ob m', 'm_1 \\Pc j', Bj, 'm_1 \\Os', 'm \\Os', Bn);
  const throughB = (x: string, before: string[], after: string[]) => [
    mk(...before, bbj(`\\Ot n,${x} \\Os`, `i \\Od n,${x} \\Os`), ...after),
    mk(...before, bbj(`${x} \\Os,\\Ot n`, `i \\Od n,${x} \\Os`), ...after),
    mk(...before, bbj(`${x} \\Os,\\Ot n`, `${x} \\Os,i \\Od n`), ...after),
    mk(...before, `${x} \\Os`, Bj, ...after),
  ];
  const q0 = mk(...pre, 'm_1 \\Pc j', 'i \\Ob m', Bj, 'm_1 \\Os', 'm \\Os', Bn);
  const a = throughB('m_1', [...pre, 'm_1 \\Pc j', 'i \\Ob m'], ['m \\Os', Bn]);
  const q1 = mk(...pre, 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', Bj, 'm \\Os', Bn);
  const b = throughB('m', [...pre, 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m'], [Bn]);
  chains.push({ name: 's12', exprs: [L, q0, ...a, q1, ...b] });
}

// ---- s13 ----
{
  const L = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', 'm \\Os', Bj, Bn);
  const M1 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', Bj, Bn);
  const R = mk('i \\Pb j', Bj, Bn);
  chains.push({ name: 's13', exprs: [L, M1, R] });
}
// ---- s14 ----
{
  const L = mk('i \\Pb j', Bj, Bn);
  const M1 = mk('i \\Pb j', bbj('\\Ot n,n \\Pu', 'i \\Od n'), Bn);
  const R = mk('i \\Pb j', bbj('\\Ot n,n \\Pu', 'i \\Od n,n \\nPu'), Bn);
  chains.push({ name: 's14', exprs: [L, M1, R] });
}
// ---- s16 ----
{
  const L = mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,${Bn}`, `i \\Od n,n \\nPu,${Bn}`));
  const M1 = mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', `i \\Od n,n \\nPu,${Bn}`));
  const R = mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', 'i \\Od n,n \\nPu,n \\Os,\\Tc c_2'));
  chains.push({ name: 's16', exprs: [L, M1, R] });
}

const endpointStep: Record<string, number> = { s6: 6, s12: 12, s13: 13, s14: 14, s16: 16 };
const out: string[] = [];
let allOk = true;
for (const c of chains) {
  const step = endpointStep[c.name];
  if (step !== undefined) {
    const r = rc(step);
    const okL = ensure(c.exprs[0]!) === ensure(r.left);
    const okR = ensure(c.exprs[c.exprs.length - 1]!) === ensure(r.right);
    if (!okL || !okR) {
      allOk = false;
      console.log(`!! ${c.name} endpoint mismatch L=${okL} R=${okR}`);
    }
  }
  out.push(`%% ${c.name}`);
  console.log(`== ${c.name}`);
  for (let i = 0; i < c.exprs.length - 1; i++) {
    const h = hop(book(c.exprs[i]!), book(c.exprs[i + 1]!)); // verifier-style: if(...) display input
    if (h === 'FAIL') allOk = false;
    console.log(`  h${i}: ${h}`);
    out.push(`%% hop ${i}: ${h}`);
    const tgt = i + 1 < c.exprs.length - 1 ? i + 1 : -1;
    if (tgt > 0) out.push(`\\Rq, ${book(c.exprs[tgt]!).replace(/^,\s*/, '')}\\\\\\\\`);
  }
  console.log(`  mids=${c.exprs.length - 2}`);
}
fs.writeFileSync(path.join(__dirname, 'out/ch16-135-mids.txt'), out.join('\n') + '\n');
console.log(allOk ? 'ALL CHAINS OK' : 'SOME FAIL');
