/**
 * Re-apply early mid fills for thms 5,7,14,17,149,151 after git wipe.
 */
import fs from 'fs';
import { checkPath, fingerprint, stepsFor, just } from './ch19-lab';

function insertAfterExact(tex: string, needle: string, block: string): string {
  const i = tex.indexOf(needle);
  if (i < 0) throw new Error('needle not found: ' + needle.slice(0, 120));
  if (tex.indexOf(needle, i + 1) >= 0) throw new Error('needle not unique: ' + needle.slice(0, 80));
  const lineEnd = tex.indexOf('\n', i + needle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

// --- thm 5 ---
{
  const s = stepsFor(5, 'flat');
  const L = s[3]!;
  const R = s[4]!;
  const mids = [
    L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}'),
    ,
  ] as string[];
  mids[1] = mids[0]!.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, i_0 \\Pu,}');
  mids.push(mids[1]!.replace('{, i_0 \\Pe j_0, i_0 \\Pu,}', '{, i_0 \\Pu, i_0 \\Pe j_0,}'));
  mids.push(mids[2]!.replace('{, i_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu, j_0 \\Pu,}'));
  // last mid before R: may equal R after reorder
  const last = mids[3]!.replace('{, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pu,}');
  const path = [L, ...mids, last];
  // if last == R, don't include last as mid
  const end = fingerprint(last) === fingerprint(R) ? path : [...path, R];
  if (checkPath(5, end, null, true) >= 0) throw new Error('5 path');
  if (fingerprint(end[end.length - 1]!) !== fingerprint(R)) throw new Error('5 end');
  const bookMids = end.slice(1, -1);
  const needle =
    '\\Rq, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0),\\Bb{if(i_0 \\Pu)}{, i_0 \\Pe j_0,}{, j_0 \\Pu, i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,\\\\\\';
  const block =
    bookMids
      .map((m) => {
        let body = m.trim();
        if (body.startsWith(',')) body = body.slice(1).trim();
        if (body.endsWith(',')) body = body.slice(0, -1).trim();
        return `\\Rq, ${body},\\\\\\`;
      })
      .join('\n') + '\n';
  console.log('5 insert', bookMids.length);
  tex = insertAfterExact(tex, needle, block);
}

fs.writeFileSync(texPath, tex);
console.log('early partial written (5)');
