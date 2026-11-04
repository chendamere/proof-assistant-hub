import fs from 'fs';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';

// Replicate index loading from ch27-lab
const lab = fs.readFileSync('engine/scripts/ch27-lab.ts', 'utf8');
console.log('lab imports ok');

// Dynamic import of just internals - copy loadRules
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// Read how all rules are built - search in lab or shared
import * as path from 'path';

// Find theorems with spoircpo
const thms = JSON.parse(
  fs.readFileSync('src/data/theorems.ts', 'utf8').includes('spoircpo')
    ? 'null'
    : 'null'
);

// Parse theorems array by grepping built file
const theoremsModule = await import('../src/data/theorems.ts');
const all = (theoremsModule as any).theorems ?? (theoremsModule as any).default;
console.log('theorems count', Array.isArray(all) ? all.length : typeof all);

const rcpo = (Array.isArray(all) ? all : Object.values(all)).filter(
  (t: any) => t?.id?.includes('rcpo-52') || t?.id?.includes('spoircpo')
);
console.log(
  'spoircpo rules',
  rcpo.map((t: any) => ({ id: t.id, left: t.leftSide, right: t.rightSide, chapter: t.chapter }))
);

// Check pos assignment in rule index builder - look at ch27-lab all.filter
const src = fs.readFileSync('engine/scripts/ch27-lab.ts', 'utf8');
const m = src.match(/const all[\s\S]*?buildRuleIndex/);
console.log('all init snippet', m?.[0]?.slice(0, 500));
