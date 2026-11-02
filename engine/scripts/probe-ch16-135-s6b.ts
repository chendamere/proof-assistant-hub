import { jAll, ensure } from './probe-ch16-135-lib';

const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const B = '\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,}';
const Bin = '\\Bb{m \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,}';

const tests: [string, string, string][] = [
  ['pull lead Os out after B (non trailing)', mk(Bin, 'm \\Os', Bn), mk(B, 'm_1 \\Os', 'm \\Os', Bn)],
  ['pull lead Os out before B', mk(Bin, 'm \\Os', Bn), mk('m_1 \\Os', B, 'm \\Os', Bn)],
];
for (const [n, a, b] of tests) console.log(n, '=>', jAll(a, b), '\n   ', ensure(b));
