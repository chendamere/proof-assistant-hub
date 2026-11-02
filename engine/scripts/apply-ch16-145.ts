/**
 * Subnode 145: mid-paths for double-Pb expand/rearrange/Pu/fold.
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
import { normalizeSpacing } from '../src/inferenceRules/utils';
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
  let t = normalizeSpacing(s).trim();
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
  return ensure(expr).replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',');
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
const pos = CO.indexOf(CHAPTER) * 100000 + 145;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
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

const blbEmpty = '\\Blb{i \\Ps j}{,}{,}';
const blbFull =
  '\\Blb{i \\Ps j}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}';
const blbPs =
  '\\Blb{t_1 \\Ps t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}';
const blbPc =
  '\\Blb{t_1 \\Pc t_2}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}{,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,}';

const fills: Array<{ after: string; mids: string[]; to: string }> = [
  // s0
  {
    after: `,i \\Pb m,j \\Pb n,${blbEmpty},`,
    mids: [`,i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\Pb n,${blbEmpty},`],
    to: `,i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
  },
  // s1
  {
    after: `,i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
    mids: [
      `,i \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\nPu,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
      `,i \\nPu,i \\Ob t_1,j \\nPu,t_1 \\Pc m,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
      `,i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
      `,i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pc m,j \\Ob t_2,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
      `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_1 \\Os,t_2 \\Pc n,t_2 \\Os,${blbEmpty},`,
      `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pc m,t_2 \\Pc n,t_1 \\Os,t_2 \\Os,${blbEmpty},`,
    ],
    to: `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,${blbFull},`,
  },
  // s3
  {
    after: `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,${blbPs},`,
    mids: [`,i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pu,j \\Ob t_2,${blbPs},`],
    to: `,i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pu,j \\Ob t_2,t_2 \\Pu,${blbPs},`,
  },
  // s6
  {
    after: `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_1 \\Pu,t_2 \\Pu,${blbPc},`,
    mids: [
      `,i \\nPu,j \\nPu,i \\Ob t_1,t_1 \\Pu,j \\Ob t_2,t_2 \\Pu,${blbPc},`,
      `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,t_2 \\Pu,${blbPc},`,
    ],
    to: `,i \\nPu,j \\nPu,i \\Ob t_1,j \\Ob t_2,${blbPc},`,
  },
  // s19
  {
    after: `,i \\nPu,i \\Ob t_1,t_1 \\Pc m,t_1 \\Os,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{m \\Pc n}{,}{,},`,
    mids: [`,i \\Pb m,j \\nPu,j \\Ob t_2,t_2 \\Pc n,t_2 \\Os,\\Blb{m \\Pc n}{,}{,},`],
    to: `,i \\Pb m,j \\Pb n,\\Blb{m \\Pc n}{,}{,},`,
  },
];

for (const f of fills) {
  const pathSteps = [f.after, ...f.mids, f.to].map(ensure);
  for (let i = 0; i < pathSteps.length - 1; i++) {
    const just = j(pathSteps[i]!, pathSteps[i + 1]!);
    console.log('path', fingerprint(f.after).slice(0, 36), i, just ?? 'FAIL');
    if (!just) process.exit(1);
  }
}

const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);
function findAnchor(fp: string): number {
  for (let i = 0; i < lines.length; i++) {
    if (!/\\Rq|,/.test(lines[i]!)) continue;
    const buf: string[] = [];
    let jn = i;
    while (jn < lines.length) {
      const l = lines[jn]!;
      if (jn > i && (/\\bigskip|\\end\{math\}|^proof:/i.test(l.trim()) || /\\Rq/.test(l))) break;
      buf.push(l.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, ''));
      if (/\\\\/.test(l)) {
        if (fingerprint(buf.join(' ')) === fp) return jn;
        break;
      }
      jn++;
      if (jn < lines.length && /\\Rq/.test(lines[jn]!) && jn > i) break;
    }
  }
  return -1;
}

for (const f of [...fills].reverse()) {
  const end = findAnchor(fingerprint(f.after));
  if (end < 0) throw new Error('anchor missing ' + f.after);
  const trail = (lines[end]!.match(/(\\+)\s*$/) || ['', '\\\\'])[1]!;
  // Prefer book-style if() in Blb conditions when present in surrounding lines
  const insert = f.mids.map((m) => {
    let body = bookBody(m);
    body = body
      .replace(/\\Blb\{i \\Ps j\}/g, '\\Blb{if(i \\Ps j)}')
      .replace(/\\Blb\{t_1 \\Ps t_2\}/g, '\\Blb{if(t_1 \\Ps t_2)}')
      .replace(/\\Blb\{t_1 \\Pc t_2\}/g, '\\Blb{if(t_1 \\Pc t_2)}')
      .replace(/\\Blb\{m \\Pc n\}/g, '\\Blb{if(m \\Pc n)}');
    return `\\Rq${body}${trail}`;
  });
  lines.splice(end + 1, 0, ...insert);
  console.log('inserted', f.mids.length, 'after', f.after.slice(0, 48));
}

fs.writeFileSync(texPath, lines.join('\n'));
execSync('node scripts/extract-proof-steps.js', { cwd: root, stdio: 'inherit' });
console.log('done');
