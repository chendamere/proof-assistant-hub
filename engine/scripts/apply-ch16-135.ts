/**
 * Subnode table::135 (thm133): mids for rearrange / Os-past-Bb / fold / case-focus.
 */
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CHAPTER = 'Rules_of_Relationship_of_Subnode';
const CO = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Rules_of_Empty_Branch_Function',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Next_Order_Induction',
  'Recursive_Function_R',
  'Previous_Order_Induction',
  'Recursive_Function_R_Prev',
  'Rules_of_Node_Ring',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Rules_of_Relationship_of_Subnode',
];
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../..');
const texPath = path.join(root, `src/data/theorems/${CHAPTER}.tex`);

function ensure(s: string) {
  let t = normalizeSpacing(stripDisplayIfConditions(s))
    // book sometimes glues operand to command: n\Pu → n \Pu
    .replace(/([A-Za-z0-9])\\/g, '$1 \\')
    .trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function fingerprint(expr: string): string {
  return ensure(expr)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}
function bookBody(expr: string) {
  return ensure(expr)
    .replace(/,(?!\s)/g, ', ')
    .replace(/,\s+$/, ',')
    .replace(/\\Bb\{m \\Pc t\}/g, '\\Bb{if(m \\Pc t)}')
    .replace(/\\Bb\{j \\Pc t\}/g, '\\Bb{if(j \\Pc t)}')
    .replace(/\\Bb\{n \\Pu\}/g, '\\Bb{if(n \\Pu)}');
}
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const pos = CO.indexOf(CHAPTER) * 100000 + 135;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos && r.id !== 'rules-of-relationship-of-subnode-133-ibjbifi'),
  new Map()
);
function j(a0: string, b0: string) {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const T = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const BBm = '\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,}';
const BBj = '\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,}';

const fills: Array<{ after: string; mids: string[]; to: string }> = [
  {
    after: `,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\nPu,i \\Ob m,${BBm},m \\Os,${T},`,
    mids: [
      `,i \\Ob m_1,m_1 \\Pc j,i \\nPu,m_1 \\Os,i \\Ob m,${BBm},m \\Os,${T},`,
      `,i \\Ob m_1,i \\nPu,m_1 \\Pc j,m_1 \\Os,i \\Ob m,${BBm},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,${BBm},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os,${BBm},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os,${BBm},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,m_1 \\Os,i \\Od n,},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,},m \\Os,${T},`,
    ],
    to: `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,${BBm},m_1 \\Os,m \\Os,${T},`,
  },
  {
    after: `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,${BBj},m_1 \\Os,m \\Os,${T},`,
    mids: [
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,m_1 \\Os,\\Ot n,}{,i \\Od n,m_1 \\Os,},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os,${BBj},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os,${BBj},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,${BBj},m \\Os,${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,\\Ot n,m \\Os,}{,i \\Od n,m \\Os,},${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,m \\Os,\\Ot n,}{,i \\Od n,m \\Os,},${T},`,
      `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,m \\Os,\\Ot n,}{,m \\Os,i \\Od n,},${T},`,
    ],
    to: `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os,${BBj},${T},`,
  },
  {
    after: `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os,${BBj},${T},`,
    mids: [`,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,${BBj},${T},`],
    to: `,i \\Pb j,${BBj},${T},`,
  },
  {
    after: `,i \\Pb j,${BBj},${T},`,
    mids: [`,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,},${T},`],
    to: `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,n \\nPu,},${T},`,
  },
  {
    after: `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
    mids: [
      `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
    ],
    to: `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`,
  },
];

for (const f of fills) {
  const pathSteps = [f.after, ...f.mids, f.to].map(ensure);
  for (let i = 0; i < pathSteps.length - 1; i++) {
    const just = j(pathSteps[i]!, pathSteps[i + 1]!);
    console.log('path', fingerprint(f.after).slice(0, 40), i, just ?? 'FAIL');
    if (!just) process.exit(1);
  }
}

const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);

/** Join multiline \\Rq steps the way extract-proof-steps does. */
function findAnchor(fp: string): number {
  for (let i = 0; i < lines.length; i++) {
    const start = lines[i]!;
    if (!/\\Rq/.test(start) && !(i === 0 || !/\\Rq/.test(lines[i]!))) {
      /* only start collection on \\Rq lines or first math line */
    }
    if (!/\\Rq/.test(start) && !/^,/.test(start.trim())) continue;
    // Prefer starting at \\Rq
    if (!/\\Rq/.test(start)) continue;

    const buf: string[] = [];
    let jn = i;
    while (jn < lines.length) {
      const l = lines[jn]!;
      if (jn > i && (/\\bigskip|\\end\{math\}|^proof:/i.test(l.trim()) || /\\Rq/.test(l))) break;
      buf.push(l.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, ''));
      const continues = /\\+\s*$/.test(l);
      jn++;
      if (!continues) break;
      // continuation line without \\Rq
      if (jn < lines.length && /\\Rq/.test(lines[jn]!)) break;
    }
    const joined = buf.join(' ');
    if (fingerprint(joined) === fp) return jn - 1; // last physical line of the step
  }
  return -1;
}

const planned: Array<{ end: number; insert: string[]; label: string }> = [];
for (const f of fills) {
  const end = findAnchor(fingerprint(f.after));
  if (end < 0) throw new Error('anchor missing ' + fingerprint(f.after).slice(0, 120));
  const trail = (lines[end]!.match(/(\\+)\s*$/) || ['', '\\\\\\\\'])[1]!;
  planned.push({
    end,
    insert: f.mids.map((m) => `\\Rq${bookBody(m)}${trail}`),
    label: fingerprint(f.after).slice(0, 60),
  });
}
// Insert bottom-up so earlier line numbers stay valid
for (const p of [...planned].sort((a, b) => b.end - a.end)) {
  lines.splice(p.end + 1, 0, ...p.insert);
  console.log('inserted', p.insert.length, 'after L', p.end, p.label);
}

fs.writeFileSync(texPath, lines.join('\n'));
execSync('node scripts/extract-proof-steps.js', { cwd: root, stdio: 'inherit' });
console.log('done');
