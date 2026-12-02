import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';

// Inline the production bundle so the tour also opens from Finder without a server.
const result = await build({
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    cssCodeSplit: false,
    rollupOptions: { input: 'src/main.jsx', output: { format: 'iife', inlineDynamicImports: true } }
  }
});
const script = result.output.find(file => file.type === 'chunk').code;
const css = result.output.find(file => file.fileName.endsWith('.css')).source;
const template = await readFile('index.html', 'utf8');
const html = template.replace('</head>', () => '<style>' + css + '</style>\n</head>')
  .replace('<script type="module" src="./src/main.jsx"></script>',
    () => '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>');
await mkdir('dist', { recursive: true });
await writeFile('dist/index.html', html);
console.log('Built dist/index.html');
