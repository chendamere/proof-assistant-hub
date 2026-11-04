import fs from 'fs';
import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j === 'thm-empty-branch-null' ? null : j;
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

function find(a: string[], tok: string) {
  const t = kk(tok);
  const i = a.findIndex((x) => kk(x) === t);
  if (i < 0) throw new Error('missing ' + tok + ' in ' + fingerprint(join(a)));
  return i;
}

const L = stepsFor(38, 'base')[11]!;
const R = stepsFor(38, 'base')[12]!;
let cur = L;
const path: string[] = [cur];

function go(next: string, label: string) {
  const j = hop(cur, next);
  console.log(`${label}: ${j ?? 'FAIL'}`);
  if (!j) {
    console.log('  L', fingerprint(cur));
    console.log('  R', fingerprint(next));
    throw new Error(label);
  }
  cur = next;
  path.push(cur);
}

function side(r: string, n: string) {
  // After Cpo(r), insert Oc/Os via create-copy pieces.
  // Current expected: ... r Pu, Cpo(r), ... OR ... Cpo(r), r Pu, ...
  // We want: create Oc Os near Cpo(r), then rearrange to r Pu, r Oc n, ..., then ops5.

  // Add r Oc n, n Os after Cpo(r)
  {
    const a = split(cur);
    const i = find(a, `Cpo(${r})`);
    a.splice(i + 1, 0, `${r} \\Oc ${n}`, `${n} \\Os`);
    go(join(a), `create-copy ${r}`);
  }
  // create-next: n On, n Op after Oc
  {
    const a = split(cur);
    const i = find(a, `${r} \\Oc ${n}`);
    a.splice(i + 1, 0, `${n} \\On`, `${n} \\Op`);
    go(join(a), `create-next ${n}`);
  }
  // drop Op
  {
    const a = split(cur);
    a.splice(find(a, `${n} \\Op`), 1);
    go(join(a), `drop Op ${n}`);
  }
  // Move Cpo after Oc block so Pu is adjacent to Oc: use f-cpo-6
  // Want: r Pu, r Oc n, Cpo(r), n On, n Os
  // Currently likely: r Pu, Cpo(r), r Oc n, n On, n Os
  {
    const a = split(cur);
    const iCpo = find(a, `Cpo(${r})`);
    const iOc = find(a, `${r} \\Oc ${n}`);
    if (iCpo + 1 === iOc) {
      // swap Cpo with Oc via f6: Cpo, Oc -> Oc, Cpo but we need Pu, Oc, Cpo
      // f6: Cpo, Oc <=> Oc, Cpo when... actually f6 is i Oc m, Cpo(r) <=> Cpo(r), i Oc m
      // From Cpo(r), r Oc n -> r Oc n, Cpo(r) by reverse f6? 
      // L of f6: i Oc m, Cpo(r)  R: Cpo(r), i Oc m
      // So Cpo, Oc -> Oc, Cpo is NOT directly f6 unless we use reverse with different arrangement.
      // Current: Pu, Cpo, Oc, On, Os
      // Apply reverse of R->L of f6 on Cpo, Oc? R is Cpo, Oc and L is Oc, Cpo - YES reverse!
      [a[iCpo], a[iOc]] = [a[iOc]!, a[iCpo]!];
      // Now: Pu, Oc, Cpo, On, Os — but On is still after where Oc was... 
      // after swap: Pu, Oc, Cpo, On, Os only if Oc was right after Cpo and On after Oc.
      // Before: Pu, Cpo, Oc, On, Os indices: iPu, iCpo, iOc=iCpo+1, iOn=iOc+1
      // After swap Cpo<->Oc: Pu, Oc, Cpo, On, Os — On still at old iOc+1 = iCpo+2. Good.
      go(join(a), `f6 move Cpo past Oc ${r}`);
    } else {
      throw new Error(`unexpected Cpo/Oc layout for ${r}: ` + fingerprint(cur));
    }
  }
  // ops5: r Pu, r Oc n -> r Oc n, n Pu
  {
    const a = split(cur);
    const iPu = find(a, `${r} \\Pu`);
    const iOc = find(a, `${r} \\Oc ${n}`);
    if (iOc !== iPu + 1) throw new Error(`Pu not before Oc ${r}`);
    a.splice(iPu, 1);
    const iOc2 = find(a, `${r} \\Oc ${n}`);
    a.splice(iOc2 + 1, 0, `${n} \\Pu`);
    go(join(a), `ops5 ${r}`);
  }
  // bubble n Pu past On: Oc, n Pu, Cpo?, n On, n Os -> need final Oc, n On, n Pu, n Os
  {
    const a = split(cur);
    const iPu = find(a, `${n} \\Pu`);
    const iOn = find(a, `${n} \\On`);
    if (iOn === iPu + 1) {
      [a[iPu], a[iOn]] = [a[iOn]!, a[iPu]!];
      go(join(a), `bubble ${n} Pu past On`);
    } else if (iPu === iOn + 1) {
      // already good
    } else {
      // Cpo may be between Pu and On: Oc, n Pu, Cpo, n On, n Os
      // move Cpo after Os or before Oc using f6
      const iCpo = find(a, `Cpo(${r})`);
      if (iCpo === iPu + 1 && iOn === iCpo + 1) {
        // swap Cpo with On? or move Cpo to after Oc block end
        // Use f6: currently Oc, nPu, Cpo - move Cpo before Oc: Cpo, Oc, nPu? 
        // Better: swap nPu with Cpo (independent? share n? Cpo(r) and n Pu - different ids, OK)
        [a[iPu], a[iCpo]] = [a[iCpo]!, a[iPu]!];
        // now Oc, Cpo, n Pu, n On, n Os
        go(join(a), `swap ${n} Pu with Cpo`);
        const a2 = split(cur);
        const iPu2 = find(a2, `${n} \\Pu`);
        const iOn2 = find(a2, `${n} \\On`);
        [a2[iPu2], a2[iOn2]] = [a2[iOn2]!, a2[iPu2]!];
        go(join(a2), `bubble ${n} Pu past On`);
      } else {
        throw new Error(`bubble layout ${n}: ` + fingerprint(cur));
      }
    }
  }
}

console.log('start', fingerprint(L));
side('r_1', 'n_1');
side('r_2', 'n_2');
console.log('cur', fingerprint(cur));
console.log('R  ', fingerprint(R));
if (fingerprint(cur) !== fingerprint(R)) {
  const j = hop(cur, R);
  console.log('final reorder:', j ?? 'FAIL');
  if (j) path.push(R);
  else {
    // show multiset diff
    const A = split(cur).map(kk).sort();
    const B = split(R).map(kk).sort();
    console.log('only cur', A.filter((x) => !B.includes(x)));
    console.log('only R', B.filter((x) => !A.includes(x)));
  }
} else {
  console.log('EXACT MATCH');
}
fs.writeFileSync('out/ch26-38-path11.json', JSON.stringify(path.map(fingerprint), null, 2));
console.log('path steps', path.length);
