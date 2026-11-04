// node engine/scripts/chain2tex.cjs chainfile "<theorem marker line>"  -> splices chain (one expression per line) into the proof block
const fs = require('fs');
const { execFileSync } = require('child_process');
const lines = fs
  .readFileSync(process.argv[2], 'utf8')
  .split(/\r?\n/)
  .map((l) => l.replace(/\\\\+\s*$/, '').replace(/^\s*\\Rq\s*/, '').trim())
  .filter(Boolean);
const body = lines
  .map((s, i) => (i === 0 ? s : `\\Rq, ${s.replace(/^,\s*/, '')}`) + (i === lines.length - 1 ? '' : '\\\\\\\\'))
  .join('\n');
const tmp = process.argv[2] + '.tex';
fs.writeFileSync(tmp, body + '\n');
execFileSync('node', ['engine/scripts/splice-proof.cjs', process.argv[3], tmp], { stdio: 'inherit' });
