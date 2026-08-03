import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(root, 'site');

mkdirSync(site, { recursive: true });

cpSync(join(root, 'examples/html/index.html'), join(site, 'index.html'));
cpSync(join(root, 'dist/style.css'), join(site, 'style.css'));
cpSync(join(root, 'dist/cron-field.iife.js'), join(site, 'cron-field.iife.js'));
writeFileSync(join(site, '.nojekyll'), '');

console.log('Pages site written to site/');
