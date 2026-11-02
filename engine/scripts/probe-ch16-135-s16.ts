import { jAll, ensure } from './probe-ch16-135-lib';

const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const bbj = (t: string, f: string) => `\\Bb{j \\Pc t}{,${t},}{,${f},}`;

const tests: [string, string, string][] = [
  ['top: n Pu, Bn', mk('n \\Pu', Bn), mk('n \\Pu', 'n \\Os', '\\Tc c_1')],
  ['top: Ot n, n Pu, Bn', mk('\\Ot n', 'n \\Pu', Bn), mk('\\Ot n', 'n \\Pu', 'n \\Os', '\\Tc c_1')],
  [
    'in arm (true), false arm plain',
    mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,${Bn}`, 'i \\Od n')),
    mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', 'i \\Od n')),
  ],
  [
    'in arm (true), false arm with Bn',
    mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,${Bn}`, `i \\Od n,n \\nPu,${Bn}`)),
    mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', `i \\Od n,n \\nPu,${Bn}`)),
  ],
  [
    'in arm (false) with true done',
    mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', `i \\Od n,n \\nPu,${Bn}`)),
    mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', 'i \\Od n,n \\nPu,n \\Os,\\Tc c_2')),
  ],
];
for (const [n, a, b] of tests) console.log(n, '=>', jAll(a, b), '\n   ', ensure(b));
