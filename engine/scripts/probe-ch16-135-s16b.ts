import * as cf from '../src/inferenceRules/caseFocus';
import { ensure } from './probe-ch16-135-lib';

const mk = (...parts: string[]) => ',' + parts.join(',') + ',';
const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const bbj = (t: string, f: string) => `\\Bb{j \\Pc t}{,${t},}{,${f},}`;
const L = mk('i \\Pb j', bbj(`\\Ot n,n \\Pu,${Bn}`, `i \\Od n,n \\nPu,${Bn}`));
const M1 = mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', `i \\Od n,n \\nPu,${Bn}`));
const R = mk('i \\Pb j', bbj('\\Ot n,n \\Pu,n \\Os,\\Tc c_1', 'i \\Od n,n \\nPu,n \\Os,\\Tc c_2'));
for (const [a, b] of [
  [L, M1],
  [M1, R],
  [L, R],
] as const) {
  const hits = Object.entries(cf)
    .filter(([k, f]) => k.startsWith('matches') && typeof f === 'function' && (f as any)(ensure(a), ensure(b)))
    .map(([k]) => k);
  console.log(hits);
}

