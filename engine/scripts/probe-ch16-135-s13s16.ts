import { chain } from './probe-ch16-135-lib';

const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const bbj = (t: string, f: string) => `\\Bb{j \\Pc t}{,${t},}{,${f},}`;

// s13: L = R(s12); R = i Pb j, B', Bn
{
  const L = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', 'm \\Os', bbj('\\Ot n', 'i \\Od n'), Bn);
  const M1 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', bbj('\\Ot n', 'i \\Od n'), Bn);
  const R = mk('i \\Pb j', bbj('\\Ot n', 'i \\Od n'), Bn);
  chain('s13', [L, M1, R]);
}
// s14
{
  const L = mk('i \\Pb j', bbj('\\Ot n', 'i \\Od n'), Bn);
  const M1 = mk('i \\Pb j', bbj('\\Ot n,n \\Pu', 'i \\Od n'), Bn);
  const R = mk('i \\Pb j', bbj('\\Ot n,n \\Pu', 'i \\Od n,n \\nPu'), Bn);
  chain('s14', [L, M1, R]);
}
// s16
{
  const L = mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,${Bn}`, `i \\Od n,n \\nPu,${Bn}`));
  const M1 = mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,n \\Os,\\Tc c_1`, `i \\Od n,n \\nPu,${Bn}`));
  const R = mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', 'i \\Od n,n \\nPu,n \\Os,\\Tc c_2'));
  chain('s16', [L, M1, R]);
}
