import { ensure, indexFor, just } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { theorems } from '../../src/data/theorems';

const rule = theorems.find((t) => t.id === 'theorems-of-identical-node-comparison-76-isjbifj')!;
const idx = indexFor(128);

function tryMatch(name: string, a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  const r = checkInferenceRules(A, B, rule.rightSide, rule.leftSide, { dagCache: idx.dagCache });
  const j = just(128, a, b);
  console.log(name, 'rule', r.match, 'just', j);
}

const nest = '{,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_3,}';
const fa = '{,i_0 \\Ps i_1,j_0 \\Ps j_1,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_2,}';
const head = ',i \\Oc i_0,i \\Oc i_1,j \\Oc j_0,j \\Oc j_1,i_0 \\Ps i_1,j_0 \\Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),';

tryMatch(
  'mini+Os',
  `,\\Bb{i_0 \\Pe j_0}{,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}${nest},}{,\\Tc c_2,},`,
  `,\\Bb{i_0 \\Pe j_0}{,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}${nest},}{,\\Tc c_2,},`
);
tryMatch(
  'mini+Os+iPs',
  `,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}${nest},}{,\\Tc c_2,},`,
  `,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}${nest},}{,\\Tc c_2,},`
);
tryMatch(
  'mini+Os+fa',
  `,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}${nest},}${fa},`,
  `,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}${nest},}${fa},`
);
tryMatch(
  'full short',
  `${head}\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}${nest},}${fa},`,
  `${head}\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}${nest},}${fa},`
);
tryMatch(
  'full if()',
  `${head}\\Bb{if(i_0 \\Pe j_0)}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{if(j_0 \\Pe i_0)}${nest},}${fa},`,
  `${head}\\Bb{if(i_0 \\Pe j_0)}{,i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{if(j_1 \\Pe i_0)}${nest},}${fa},`
);
