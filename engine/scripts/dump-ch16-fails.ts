import fs from 'fs';

const lines = fs
  .readFileSync('engine/scripts/out/recheck-ch16.jsonl', 'utf8')
  .trim()
  .split(/\n/)
  .filter(Boolean)
  .map((l) => JSON.parse(l));

for (const f of lines) {
  console.log('#' + f.key.split('::')[1] + ' s' + f.step);
  console.log(' L', f.left);
  console.log(' R', f.right);
  console.log('');
}
