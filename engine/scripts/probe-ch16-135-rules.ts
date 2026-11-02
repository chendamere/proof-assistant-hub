import { all, pos135 } from './probe-ch16-135-lib';

const re = /^rules-of-relationship-of-subnode-(\d+)-/;
for (const r of all) {
  const m = r.id.match(re);
  if (!m) continue;
  const n = +m[1]!;
  if (n <= 14 || (n >= 50 && n <= 56) || n >= 107) console.log(n, r.leftSide, '  <=>  ', r.rightSide);
}
