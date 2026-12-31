import fs from 'fs';
import path from 'path';
import { loadBook, parseChapter, wrap } from './manuscript.js';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Map chapter/section names to categories
function mapToCategory(chapter, section) {
  const chapterLower = chapter.toLowerCase();
  const sectionLower = section.toLowerCase();
  
  if (chapterLower.includes('operator') || sectionLower.includes('operator')) {
    return 'operators';
  }
  if (chapterLower.includes('relationship') || sectionLower.includes('relationship') || 
      sectionLower.includes('comparison') || sectionLower.includes('connectivity') ||
      sectionLower.includes('subnode') || sectionLower.includes('node')) {
    return 'relationships';
  }
  if (sectionLower.includes('proposition') || sectionLower.includes('branch')) {
    return 'propositions';
  }
  if (sectionLower.includes('induction')) {
    return 'induction';
  }
  if (sectionLower.includes('arithmetic') || sectionLower.includes('number') ||
      sectionLower.includes('addition') || sectionLower.includes('multiplication')) {
    return 'arithmetic';
  }
  if (sectionLower.includes('logic') || sectionLower.includes('paradox') ||
      sectionLower.includes('empty') || sectionLower.includes('branch function')) {
    return 'logic';
  }
  
  // Default to operators if unclear
  return 'operators';
}

// Generate a unique ID from filename and rule content
function generateId(filename, index, leftSide, rightSide) {
  const baseName = path.basename(filename, '.tex').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  
  // Create a short hash from the rule content
  const contentHash = (leftSide + rightSide).slice(0, 20).replace(/[^a-z0-9]/g, '').slice(0, 8) || 'r';
  
  return `${baseName}-${index}-${contentHash}`;
}

// Generate a name from the rule content
// Extract text before ":" if present, otherwise use section/subsection name
function generateName(leftSide, rightSide, section, subsection) {
  // If there's a section or subsection, use it as the base name
  let baseName = '';
  if (subsection) {
    baseName = subsection;
  } else if (section) {
    baseName = section;
  }
  
  // Extract text before ":" if present
  if (baseName && baseName.includes(':')) {
    baseName = baseName.split(':')[0].trim();
  }
  
  // If we have a base name, return it
  if (baseName) {
    return baseName;
  }
  
  // Fallback: generate from rule content
  if (!leftSide || leftSide.trim() === '' || leftSide.trim() === ',') {
    const rightClean = rightSide.replace(/^,\s*|,\s*$/g, '').slice(0, 30);
    return `Create: ${rightClean}`;
  }
  
  // Try to extract meaningful parts
  const leftClean = leftSide.replace(/^,\s*|,\s*$/g, '').slice(0, 40);
  const rightClean = rightSide.replace(/^,\s*|,\s*$/g, '').slice(0, 40);
  
  return `${leftClean} ⟺ ${rightClean}`;
}

// Determine if a rule type should be 'axiom', 'definition', or 'theorem'
function determineRuleType(chapter, section, subsection, hasProof, filename) {
  const chapterLower = chapter.toLowerCase();
  const sectionLower = section.toLowerCase();
  const subsectionLower = subsection.toLowerCase();
  const filenameLower = filename.toLowerCase();
  
  // Check for explicit "axiom" indicators
  if (sectionLower.includes('axiom') || subsectionLower.includes('axiom') || 
      chapterLower.includes('axiom') || filenameLower.includes('axiom')) {
    return 'axiom';
  }
  
  // Check for explicit "definition" indicators
  if (sectionLower.includes('definition') || subsectionLower.includes('definition') ||
      chapterLower.includes('definition')) {
    return 'definition';
  }
  
  // If there's a proof, it's likely a theorem
  if (hasProof) {
    return 'theorem';
  }
  
  // Default to theorem for theorem files
  return 'theorem';
}

const escape = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

/** Citable rules of one chapter. Hypothetical rules (`A \Rq B \Ri C \Rq D`) stay out of the library. */
function toRules(chapter) {
  return chapter.rules.filter((r) => !r.hypothetical).map((r) => {
    const plainLeft = wrap(r.left);
    const plainRight = wrap(r.right);
    const leftSide = escape(plainLeft);
    const rightSide = escape(plainRight);
    const sub = r.subsection || r.subsubsection;
    return {
      id: generateId(`${r.filename}.tex`, r.index - 1, leftSide, rightSide),
      name: generateName(leftSide, rightSide, r.section || r.chapter, sub),
      type: determineRuleType(r.chapter, r.section, sub, r.steps.length > 0, r.filename),
      category: mapToCategory(r.chapter, r.section),
      description: `${r.section || r.chapter}${sub ? ' - ' + sub : ''}`,
      leftSide,
      rightSide,
      plainLeft,
      plainRight,
      section: r.section || undefined,
      subsection: sub || undefined,
    };
  });
}

export const parseLatexFile = (filePath) => toRules(parseChapter(filePath));

function main() {
  const outputFile = path.join(__dirname, '../src/data/theorems.ts');
  const allRules = loadBook({ expand: false }).flatMap(toRules);
  console.log(`Total rules extracted: ${allRules.length}`);

  // Generate TypeScript output
  const output = `// Auto-generated from LaTeX theorem files
// Run: npm run extract-theorems

export type RuleType = 'axiom' | 'definition' | 'theorem';
export type RuleCategory = 
  | 'operators' 
  | 'relationships' 
  | 'propositions' 
  | 'induction' 
  | 'arithmetic' 
  | 'logic';

export interface Rule {
  id: string;
  name: string;
  type: RuleType;
  category: RuleCategory;
  description: string;
  leftSide: string;
  rightSide: string;
  section?: string;
  subsection?: string;
}

export const theorems: Rule[] = [
${allRules.map(rule => {
  const sectionStr = rule.section ? `    section: '${rule.section.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',` : '';
  const subsectionStr = rule.subsection ? `    subsection: '${rule.subsection.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',` : '';
  
  return `  {
    id: '${rule.id}',
    name: '${rule.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',
    type: '${rule.type}',
    category: '${rule.category}',
    description: '${rule.description.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',
    leftSide: '${rule.leftSide}',
    rightSide: '${rule.rightSide}',${sectionStr ? '\n' + sectionStr : ''}${subsectionStr ? '\n' + subsectionStr : ''}
  },`;
}).join('\n')}
];
`;
  
  fs.writeFileSync(outputFile, output, 'utf-8');
  console.log(`\nOutput written to: ${outputFile}`);
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) main();
