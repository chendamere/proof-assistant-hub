import { j, chain, all, pos135, index } from './probe-ch16-135-lib';
import { checkInferenceRules } from '../src/inferenceRules';

const T = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const BBm = ',\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},';
const BBj = ',\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},';

// Finish s6
chain('s6b', [
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`,
]);

// Os past Bb?
const a = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBm}m \\Os${T}`;
const b = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`;
console.log('Os past Bb', j(a, b));

// via distribute into then out?
const c = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm.replace(
  '{,\\Ot n,}{,i \\Od n,}',
  '{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,}'
)}m \\Os${T}`;
console.log('push Os into Bb', j(a, c));
console.log('pull Os out right', j(c, b));

// Search short Os+Bb Pc rules
for (const r of all.filter((x) => x.pos < pos135)) {
  if (r.leftSide.length > 90) continue;
  if (/\\Os/.test(r.leftSide) && /\\Bb\{if\(.*\\Pc/.test(r.leftSide + r.rightSide)) {
    console.log(r.id, r.leftSide, '↔', r.rightSide);
  }
}

// s12 finish: after Ob past Pc, need Os past Bb similarly  
chain('s12b', [
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m${BBj}m_1 \\Os,m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os${BBj}${T}`,
]);

// s16: stepwise case focus
chain('s16b', [
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
  // focus true arm
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
  // focus false
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`,
]);
