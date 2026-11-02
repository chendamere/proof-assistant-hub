/**
 * Tree_Order 62: mid-paths for Os/Pb bubble (s3), Ps/Pc drop (s11),
 * create-copy through Or (s15; Ps mid optional — derived covers direct).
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

const CHAPTER = 'Tree_Order_Induction';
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
  'Tree_Order_Induction',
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
  let body = ensure(expr);
  return body.replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',');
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
const pos = CO.indexOf(CHAPTER) * 100000 + 62;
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

const fills: Array<{ after: string; mids: string[]; to: string }> = [
  // s3: bubble i2 Os past two Pb via subnode-61 ×2 + swap-release-release
  {
    after: ',i \\Oc i_1,i \\Oc i_2,i_2 \\Os,i_1 \\Pb i,i_1 \\Pb i,i_1 \\Os,',
    mids: [
      ',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_2 \\Os,i_1 \\Pb i,i_1 \\Os,',
      ',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_1 \\Pb i,i_2 \\Os,i_1 \\Os,',
    ],
    to: ',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,',
  },
  // s11: drop Pc (193), bubble Ps to Oc, copy-identical
  {
    after: ',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i \\Pc i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,',
    mids: [
      ',i \\Oc i_1,i \\Oc i_2,i \\Ps i_1,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,',
      ',i \\Oc i_1,i \\Ps i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,',
    ],
    to: ',i \\Oc i_1,i \\Oc i_2,i_2 \\Pb i_1,i_1 \\Pb i,i_1 \\Os,i_2 \\Os,',
  },
  // s15: direct create-copy-through-Or (Ps absorbed) — no mids needed if derived fires;
  // keep empty mids only when already justified; otherwise insert Ps-drop mid.
  {
    after: ',i \\Oc i_1,i \\Oc i_2,i \\Ps i_2,\\Or,i_1 \\Os,i_2 \\Os,',
    mids: [],
    to: ',\\Or,',
  },
];

for (const f of fills) {
  const pathSteps = [f.after, ...f.mids, f.to].map(ensure);
  for (let i = 0; i < pathSteps.length - 1; i++) {
    const just = j(pathSteps[i]!, pathSteps[i + 1]!);
    console.log('path', fingerprint(f.after).slice(0, 48), i, just ?? 'FAIL');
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
  if (f.mids.length === 0) {
    // still require the book edge itself to be justified (derived)
    if (!j(f.after, f.to)) throw new Error('s15 not justified');
    console.log('s15 direct ok, no insert');
    continue;
  }
  const end = findAnchor(fingerprint(f.after));
  if (end < 0) throw new Error('anchor missing ' + f.after);
  const trail = (lines[end]!.match(/(\\+)\s*$/) || ['', '\\\\'])[1]!;
  const insert = f.mids.map((m) => `\\Rq${bookBody(m)}${trail}`);
  lines.splice(end + 1, 0, ...insert);
  console.log('inserted', f.mids.length, 'after', f.after.slice(0, 50));
}

fs.writeFileSync(texPath, lines.join('\n'));
execSync('node scripts/extract-proof-steps.js', { cwd: root, stdio: 'inherit' });
console.log('done');
