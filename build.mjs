import { mkdir, copyFile, cp } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'titanium-research.html', 'smart-irrigation.html', 'resume.html', 'styles.css', 'script.js', 'favicon.svg']) {
  await copyFile(file, `dist/${file}`);
}
await cp('assets', 'dist/assets', {recursive: true});
console.log('Portfolio built successfully in dist/');
