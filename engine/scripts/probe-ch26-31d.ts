import { just, ensure, checkPath, fingerprint, stepsFor } from './ch26-lab';

// Gradual reorder for step 6
const a = ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,';
const b = ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,';

const mids = [
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
];
console.log('direct', just(31, a, b));
for (const m of mids) {
  console.log((just(31, a, m) ?? 'FAIL') + ' / ' + (just(31, m, b) ?? 'FAIL'), fingerprint(m).slice(0, 80));
}

checkPath(31, [a, ...mids.filter((m, i) => i === 2), b].slice(0, 3));

// Use official steps and insert mids only where needed
const steps = stepsFor(31);
console.log('\nsteps', steps.length);
for (let i = 0; i < steps.length; i++) console.log(i, fingerprint(steps[i]!));
