import { readFile, writeFile, rename, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = join(dirname(fileURLToPath(import.meta.url)), 'docs');
const example = join(docs, 'library');
const html = await readFile(join(example, 'index.html'), 'utf8');
const css = await readFile(join(example, 'style.css'), 'utf8');
const temp = join(docs, '.library-exercise-new.zip');
try {
  await rm(temp, { force: true });
  execFileSync('zip', ['-q', '-r', temp, 'index.html', 'style.css', 'images'], { cwd: example });
  await writeFile(join(docs, 'sample.js'), 'const samplePage = ' + JSON.stringify(html) + ';\nconst sampleStyle = ' + JSON.stringify(css) + ';\n');
  await rename(temp, join(docs, 'library-exercise.zip'));
} finally {
  await rm(temp, { force: true });
}
