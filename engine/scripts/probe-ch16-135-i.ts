import { chain, j } from './probe-ch16-135-lib';

const L = `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`;
const mid = `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`;
const R = `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`;

chain('s16', [L, mid, R]);
console.log('direct', j(L, R));

// false arm has n nPu with Bb{n Pu} — that's false-arm focus (null-55)
const midF = `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`;
console.log('false first', j(L, midF), j(midF, R));
