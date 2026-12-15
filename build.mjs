import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const output = process.argv[2] || join(here, 'mars-navigator.html');

let html = readFileSync(join(here, 'template.html'), 'utf8');
const three = readFileSync(join(here, 'three.min.js'), 'utf8');
const texture = readFileSync(join(here, 'mars.jpg')).toString('base64');
const texture8k = readFileSync(join(here, 'mars-8k.webp')).toString('base64');
const molaHeight = readFileSync(join(here, 'mola-height.png')).toString('base64');
const molaRelief = readFileSync(join(here, 'mola-relief.png')).toString('base64');

html = html.replace('/*__THREE_JS__*/', () => three);
html = html.replace('__MARS_TEXTURE__', () => 'data:image/jpeg;base64,' + texture);
html = html.replace('__MOLA_HEIGHT__', () => 'data:image/png;base64,' + molaHeight);

writeFileSync(output, html);
if (!process.argv[2]) {
  writeFileSync(join(here, 'index.html'), html);
}
writeFileSync(
  join(dirname(output), 'mars-8k.js'),
  'window.__MARS_8K_DATA_URL = ' + JSON.stringify('data:image/webp;base64,' + texture8k) + ';\n' +
  'window.__MARS_MOLA_RELIEF_URL = ' + JSON.stringify('data:image/png;base64,' + molaRelief) + ';\n'
);
console.log('scritto', output, (Buffer.byteLength(html) / 1024 / 1024).toFixed(2) + ' MB');
console.log('scritto', join(dirname(output), 'mars-8k.js'), ((texture8k.length + molaRelief.length) / 1024 / 1024).toFixed(2) + ' MB (base64)');
