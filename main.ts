import fs from 'node:fs';
import path from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true });
const line = 'Sorry I missed standup—my smart lock rebooted mid-coffee and demanded two-factor authentication from the spare key I left inside my jacket on the kitchen chair.';
fs.writeFileSync(path.join(outDir, 'entry.txt'), line + '\n', { encoding: 'utf8', mode: 0o644 });
