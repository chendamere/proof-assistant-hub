/**
 * Probe reverse-create and end Cpo path from a good pivot.
 */
import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok);
  return i;
}

const steps = stepsFor(38, 'base');

// Find earliest good Ps+bothPu+Cpo pivot AFTER ops region (after ~54)
console.log('=== pivots ===');
for (let i = 54; i < steps.length; i++) {
  const s = fp(steps[i]!);
  const hasPs = s.includes('r_1 \\Ps r_10') && s.includes('r_2 \\Ps r_20');
  const hasPu = s.includes('r_1 \\Pu') && s.includes('r_2 \\Pu');
  const hasC = s.includes('Cpo(r_1)') && s.includes('Cpo(r_2)');
  const hasOc = s.includes('\\Oc');
  const hasOn = s.includes('\\On');
  if (hasPs && hasPu && hasC) {
    console.log(i, { hasOc, hasOn }, s.slice(0, 160));
  }
}

// Try f5 from step with Oc still present
console.log('\n=== f5 with Oc ===');
{
  const s = steps[70]!;
  const a = split(s);
  a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
  console.log('f5r1', hop(s, join(a)));
}

// Reverse create-copy path from a state with On
// Path11 create: Os -> On,Op,Os; drop Op; then Oc from create-next-prev?
// Looking at path11 mids - need to understand reverse.
console.log('\n=== reverse create probes ===');
const withOn = steps[58]!;
// Mini probes
const minis: [string, string, string][] = [
  ['drop On alone', ',n_1 \\On,', ','],
  ['On Os -> Os', ',n_1 \\On,n_1 \\Os,', ',n_1 \\Os,'],
  ['On Op Os -> Os', ',n_1 \\On,n_1 \\Op,n_1 \\Os,', ',n_1 \\Os,'],
  ['Oc On Os -> Os', ',r_1 \\Oc n_1,n_1 \\On,n_1 \\Os,', ',n_1 \\Os,'],
  ['Oc On Op Os -> Os', ',r_1 \\Oc n_1,n_1 \\On,n_1 \\Op,n_1 \\Os,', ',n_1 \\Os,'],
  ['create-next-prev rev', ',r_1 \\Oc n_1,n_1 \\On,n_1 \\Os,', ',n_1 \\Os,'],
  ['Oc Os -> ?', ',r_1 \\Oc n_1,n_1 \\Os,', ',n_1 \\Os,'],
  ['nPu On Os', ',n_1 \\nPu,n_1 \\On,n_1 \\Os,', ',n_1 \\nPu,n_1 \\Os,'],
];
for (const [lab, a, b] of minis) {
  console.log(lab, hop(a, b));
}

// What about create-copy reverse with Op inserted via null?
console.log('\n=== Op create ===');
console.log('Ot Op?', hop(',', ',\\Ot m,'));
console.log('null create Op from Os?', hop(',n_1 \\Os,', ',n_1 \\On,n_1 \\Op,n_1 \\Os,'));
console.log('rev that', hop(',n_1 \\On,n_1 \\Op,n_1 \\Os,', ',n_1 \\Os,'));

// From withOn: move On next to Os, insert Op between, reverse
console.log('\n=== full reverse from 58 ===');
{
  let cur = withOn;
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(lab, j ?? 'FAIL');
    if (!j) return false;
    cur = next;
    return true;
  };
  // Move n1 On next to n1 Os
  {
    const a = split(cur);
    const [on] = a.splice(find(a, 'n_1 \\On'), 1);
    a.splice(find(a, 'n_1 \\Os'), 0, on!);
    go(join(a), 'move n1 On to Os');
  }
  // Insert Op between On and Os
  {
    const a = split(cur);
    const i = find(a, 'n_1 \\On');
    a.splice(i + 1, 0, 'n_1 \\Op');
    if (!go(join(a), 'ins Op')) console.log('cannot ins Op');
  }
}

// Alternative: from step BEFORE On was created, skip On-create and go different route
console.log('\n=== find On-create step ===');
for (let i = 40; i <= 58; i++) {
  const a = fp(steps[i]!);
  const b = i + 1 < steps.length ? fp(steps[i + 1]!) : '';
  const onA = (a.match(/\\On/g) || []).length;
  const onB = (b.match(/\\On/g) || []).length;
  if (onA !== onB) console.log(i, '->', i + 1, 'On', onA, '->', onB);
}

// Show step 54 (after ops6) through 58
console.log('\n=== 54..60 ===');
for (let i = 54; i <= 60; i++) console.log(i, fp(steps[i]!));
