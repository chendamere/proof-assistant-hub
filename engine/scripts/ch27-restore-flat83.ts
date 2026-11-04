import fs from 'fs';
import { dumpFails, fingerprint as fp } from './ch27-lab';

const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));
const steps = bak['83:flat:0'].map(fp);
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
const tk = Object.keys(table).find((k) => k.startsWith('Recursive_Function_Rcpo::83::'))!;
console.log('before', table[tk].length);
table[tk] = steps;
fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
console.log('restored', steps.length, 'dumpFails', dumpFails(83, 'flat'));
