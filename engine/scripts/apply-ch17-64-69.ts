/**
 * Tree_Order 64 + 69 mid-paths / derived common-arm (Pb).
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

function makeJ(thm: number) {
  const pos = CO.indexOf(CHAPTER) * 100000 + thm;
  const index = buildRuleIndex(
    all.filter((r) => r.pos < pos),
    new Map()
  );
  return (a0: string, b0: string) => {
    const A = ensure(a0);
    const B = ensure(b0);
    if (fingerprint(A) === fingerprint(B)) return 'identity';
    if (matchesDerivedBbTransition(A, B)) return 'derived';
    for (const rule of getRulesForTransition(index, A, B)) {
      if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
        return rule.id;
    }
    return null;
  };
}

type Fill = { thm: number; after: string; mids: string[]; to: string };
const fills: Fill[] = [
  // 64 s9: drop Ps via copy-identical, then connectivity-202 subst+bubble
  {
    thm: 64,
    after: ',\\Bb{i \\Pb j}{,i \\Oc i_0,i \\Ps i_0,i_0 \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},',
    mids: [',\\Bb{i \\Pb j}{,i \\Oc i_0,i_0 \\Pc j,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},'],
    to: ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Oc i_0,i \\Pb i_0,i_0 \\Os,}{,i \\Pc j,},',
  },
  // 64 s2 + s12: derived common-arm — no tex mids
  {
    thm: 64,
    after: ',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},',
    mids: [],
    to: ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},',
  },
  {
    thm: 64,
    after: ',\\Bb{i \\Pb j}{,i \\Pc j,\\Or,}{,i \\Pc j,},',
    mids: [],
    to: ',i \\Pc j,\\Bb{i \\Pb j}{,\\Or,}{,},',
  },
  // 69 base s3
  {
    thm: 69,
    after: ',i \\Pu,i \\Pu,i \\Oc r,i \\Ps r,',
    mids: [',i \\Pu,i \\Oc r,i \\Pu,i \\Ps r,'],
    to: ',i \\Pu,i \\Oc r,i \\Ps r,i \\Pu,',
  },
  // 69 then s2
  {
    thm: 69,
    after: ',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,',
    mids: [
      ',i \\nPu,\\It \\Ps i,i \\Ob j,j \\On,Rd(j):r,j \\Os,',
      ',i \\nPu,i \\Ob j,\\It \\Ps i,j \\On,Rd(j):r,j \\Os,',
    ],
    to: ',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,j \\Os,',
  },
  // 69 then s8: bubble Pb next to Ob, drop via subnode-141
  {
    thm: 69,
    after: ',i \\nPu,i \\Ob j,j \\On,i \\Pb j,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,',
    mids: [',i \\nPu,i \\Ob j,i \\Pb j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,'],
    to: ',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,',
  },
  // 69 then s9
  {
    thm: 69,
    after: ',i \\nPu,i \\Ob j,j \\On,\\It \\Ps i,Rd(j):r,r \\Pu,j \\Os,',
    mids: [
      ',i \\nPu,i \\Ob j,\\It \\Ps i,j \\On,Rd(j):r,r \\Pu,j \\Os,',
      ',i \\nPu,\\It \\Ps i,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,',
      ',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,r \\Pu,j \\Os,',
      ',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,',
    ],
    to: ',\\It \\Ps i,i \\nPu,i \\Ob j,j \\On,Rd(j):r,j \\Os,r \\Pu,',
  },
];

for (const f of fills) {
  const j = makeJ(f.thm);
  const pathSteps = [f.after, ...f.mids, f.to].map(ensure);
  for (let i = 0; i < pathSteps.length - 1; i++) {
    const just = j(pathSteps[i]!, pathSteps[i + 1]!);
    console.log(`#${f.thm}`, fingerprint(f.after).slice(0, 40), i, just ?? 'FAIL');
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

// Insert bottom-up by later line anchors: process reverse order of fills that need insert
for (const f of [...fills].reverse()) {
  if (f.mids.length === 0) {
    console.log(`#${f.thm} derived ok, no insert`, f.after.slice(0, 40));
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
