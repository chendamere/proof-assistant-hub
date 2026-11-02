import fs from 'fs';
import { prior } from './probe-ch16-138-lib';
fs.writeFileSync('engine/scripts/out/rules-138.txt', prior.map((r) => r.id + ' | ' + r.leftSide.trim() + '  ==>  ' + r.rightSide.trim()).join('\n'));
console.log(prior.length);
