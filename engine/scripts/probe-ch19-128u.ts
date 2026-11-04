import { ensure, indexFor, just } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { theorems } from '../../src/data/theorems';

const rule = theorems.find((t) => t.id === 'theorems-of-identical-node-comparison-76-isjbifj')!;
const rule77 = theorems.find((t) => t.id === 'theorems-of-identical-node-comparison-77-isjjem')!;
const idx = indexFor(128);

function try76(name: string, a: string, b: string) {
  const r = checkInferenceRules(ensure(a), ensure(b), rule.rightSide, rule.leftSide, {
    dagCache: idx.dagCache,
  });
  console.log(name, r.match, just(128, a, b));
}

// Os arms without Tc literal
try76(
  'Os no Tc',
  `,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}{,i_0 \\Os,j_0 \\Os,}{,i_0 \\Os,j_0 \\Os,},`,
  `,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}{,i_0 \\Os,j_0 \\Os,}{,i_0 \\Os,j_0 \\Os,},`
);
// with Tc but different names
try76(
  'Os Tc x',
  `,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}{,i_0 \\Os,\\Tc x,}{,i_0 \\Os,\\Tc y,},`,
  `,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}{,i_0 \\Os,\\Tc x,}{,i_0 \\Os,\\Tc y,},`
);
// literal c_1 in arm
try76(
  'Os Tc c1',
  `,j_0 \\Ps j_1,\\Bb{j_0 \\Pe i_0}{,i_0 \\Os,\\Tc c_1,}{,i_0 \\Os,\\Tc c_3,},`,
  `,j_0 \\Ps j_1,\\Bb{j_1 \\Pe i_0}{,i_0 \\Os,\\Tc c_1,}{,i_0 \\Os,\\Tc c_3,},`
);

// prop form 77 inside outer via mid: pull nested to Pe prop
console.log(
  '77',
  just(128, `,j_0 \\Ps j_1,j_0 \\Pe i_0,`, `,j_0 \\Ps j_1,j_1 \\Pe i_0,`)
);

// Can we fold nested Bb away to Pe + duplicated arms? relationship-40 reverse?
const r40 = theorems.find((t) => t.id.includes('relationship-of-node-value-comparison-40'))!;
console.log('r40', r40?.leftSide, '<->', r40?.rightSide);
