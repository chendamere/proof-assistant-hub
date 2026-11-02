import { chain } from './probe-ch16-135-lib';

const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const bb = (t: string, f: string) => `\\Bb{j \\Pc t}{,${t},}{,${f},}`;
const B = bb('\\Ot n', 'i \\Od n');

const L = mk('i \\nPu', 'i \\Ob m_1', 'i \\Ob m', 'm_1 \\Pc j', B, 'm_1 \\Os', 'm \\Os', Bn);
const R = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', 'm \\Os', B, Bn);

const pre = ['i \\nPu', 'i \\Ob m_1'];
// release x moves from after B to before B (through the arms)
function throughB(x: string, before: string[], after: string[]) {
  return [
    mk(...before, B, `${x} \\Os`, ...after), // start
    mk(...before, bb(`\\Ot n,${x} \\Os`, `i \\Od n,${x} \\Os`), ...after), // equiv-code-dist
    mk(...before, bb(`${x} \\Os,\\Ot n`, `i \\Od n,${x} \\Os`), ...after), // swap-temp-release
    mk(...before, bb(`${x} \\Os,\\Ot n`, `${x} \\Os,i \\Od n`), ...after), // swap-id-release
    mk(...before, `${x} \\Os`, B, ...after), // connectivity-20
  ];
}

const q0 = mk(...pre, 'm_1 \\Pc j', 'i \\Ob m', B, 'm_1 \\Os', 'm \\Os', Bn); // conn-51
const a = throughB('m_1', [...pre, 'm_1 \\Pc j', 'i \\Ob m'], ['m \\Os', Bn]);
const q1 = mk(...pre, 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', B, 'm \\Os', Bn); // swap-subnode-release
const b = throughB('m', [...pre, 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m'], [Bn]);

chain('s12', [L, q0, ...a, q1, ...b.slice(1)]);
console.log('R equals last?', R === mk(...pre, 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', 'm \\Os', B, Bn));
