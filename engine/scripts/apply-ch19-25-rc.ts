/**
 * Insert thm25 Rc-pull mids by line index.
 */
import fs from 'fs';

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const text = fs.readFileSync(texPath, 'utf8');
const eol = text.includes('\r\n') ? '\r\n' : '\n';
const lines = text.split(/\r?\n/);

let idx = -1;
for (let i = 0; i < lines.length - 1; i++) {
  const a = lines[i]!;
  const b = lines[i + 1]!;
  if (
    a.includes('Rc(m_0;n_0), \\Bb{if(m_0 \\Pe n_0)}{,m_0 \\Os, n_0 \\Os,i_0 \\Os') &&
    a.includes('Tc c_4') &&
    b.startsWith('\\Rq, m \\Oc m_0, n \\Oc n_0, Rc(m_0;n_0), i \\Oc')
  ) {
    idx = i;
    break;
  }
}
if (idx < 0) {
  console.error('anchor line not found');
  process.exit(1);
}
console.log('insert after line', idx + 1);

const r = String.raw;
const mids = [
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,\Bb{if(i \Pne j)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(i \Pne j)}{,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_4,},},`,
];

const insert = mids.map((m) => `\\Rq${m}\\\\\\\\`);
lines.splice(idx + 1, 0, ...insert);
fs.writeFileSync(texPath, lines.join(eol));
console.log('inserted', mids.length, 'lines');
