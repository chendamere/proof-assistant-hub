import { just, fingerprint } from './ch24-lab';

const A3 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},';
const B3 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,Del(j),m \\Ps n,},';

// Try duplicating outside then distributing?
const outs = [
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},m \\Ps n,',
  ',m \\Ps n,\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,m \\Ps n,Del(j),},',
];
for (const M of outs) {
  console.log(just(22, A3, M) ?? 'FAIL', '->', just(22, M, B3) ?? 'FAIL', fingerprint(M));
}

// Look for Bb distribute Ps
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (/\\Bb/.test(r.leftSide + r.rightSide) && /\\Ps n/.test(r.leftSide + r.rightSide) && r.id.includes('identical') && r.leftSide.length < 80) {
    const d = (r.rightSide.match(/\\Ps/g)||[]).length - (r.leftSide.match(/\\Ps/g)||[]).length;
    if (d > 0) console.log(r.id, r.leftSide, '=>', r.rightSide);
  }
}
