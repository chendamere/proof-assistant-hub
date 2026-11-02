import { j, chain } from './probe-ch16-135-lib';
import { matchesCommonArmFactor, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const T = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const BBm = ',\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},';

// After Ob past Pc:
const start = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBm}m \\Os${T}`;
// Push Os into Bb as prefix
const pushed = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,},m \\Os${T}`;
// Reorder inside arms: Os to end
const reord = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,},m \\Os${T}`;
// Suffix pull
const pulled = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`;

console.log('start→pushed', j(start, pushed), matchesCommonArmFactor(start, pushed));
console.log('pushed→reord', j(pushed, reord));
console.log('reord→pulled', j(reord, pulled), matchesCommonArmFactor(reord, pulled));
console.log('pushed→pulled', j(pushed, pulled));
console.log('start→pulled', j(start, pulled), matchesDerivedBbTransition(start, pulled));

// Direct suffix push from the right: Bb, Os → Bb{...,Os}{...,Os}
const rightPush = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`;
// That's the goal. From start, can we treat m1 Os, Bb as needing commute?

// Try: move Bb left past Os via reverse of suffix push from a state with Os after
console.log('goal←start derived?', matchesDerivedBbTransition(start, pulled));
