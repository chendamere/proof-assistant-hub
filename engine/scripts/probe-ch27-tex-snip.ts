import fs from 'fs';

const tex = fs.readFileSync('src/data/theorems/Recursive_Function_Rcpo.tex', 'utf8');

// Find exact substring for 81p1
const markers = [
  'Rcpo(i;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_{10}), \\Rq',
  'Rcpo(i;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_{10}), \\Rq ]',
  'Rcpo(i;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_{10}), \\Rq \\]',
];
for (const m of markers) {
  console.log(JSON.stringify(m), '=>', tex.indexOf(m));
}

const i = tex.indexOf('Rcpo(i;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_{10})');
console.log('partial', i, JSON.stringify(tex.slice(i, i + 70)));

const snips: Record<string, RegExp> = {
  '81:0': /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/,
  '81:1': /Rcpo\(i;r\), Rcpo\(r_1;r\), r_1 \\Os, &Tm\(r_\{10\}\), \\Rq[\s\S]*?induction\s*\\;\s*proof:/,
  '82:0': /i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo\(i_1;r_\{10\}\),[\s\S]*?induction\s*\\;\s*proof:/,
  '84:0':
    /Rcpo\(k_1;r_\{10\}\),Rcpo\(i;r_\{10\}\), Rcpo\(k_2;r_\{20\}\),Rcpo\(j;r_\{20\}\),[\s\S]*?induction\s*\\;\s*proof:/,
};
for (const [k, re] of Object.entries(snips)) {
  const m = tex.match(re);
  console.log(k, !!m, m ? m[0].slice(-50).replace(/\r?\n/g, ' ') : '');
}
