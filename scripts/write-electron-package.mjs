import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputPath = join(process.cwd(), 'dist-electron', 'package.json');
writeFileSync(outputPath, JSON.stringify({ type: 'commonjs' }, null, 2));
