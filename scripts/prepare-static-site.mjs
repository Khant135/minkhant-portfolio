import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, 'site-dist');
const files = ['index.html', 'Min_Khant_CV.pdf'];
const assets = ['image/m_logo.png', 'image/profile.jpg'];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const file of [...files, ...assets]) {
  const src = join(root, file);
  if (!existsSync(src)) {
    throw new Error(`Missing required site file: ${file}`);
  }
  const dest = join(out, file);
  mkdirSync(join(dest, '..'), { recursive: true });
  cpSync(src, dest);
}

console.log(`Static site prepared in site-dist (${files.length + assets.length} files).`);
