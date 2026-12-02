import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repositoryDirectory = resolve(projectDirectory, '..');
const buildDirectory = resolve(projectDirectory, 'dist/aakanksha-birthday/browser');
const pagesDirectory = resolve(repositoryDirectory, 'docs');

rmSync(pagesDirectory, { recursive: true, force: true });
mkdirSync(pagesDirectory, { recursive: true });
cpSync(buildDirectory, pagesDirectory, { recursive: true });
copyFileSync(resolve(pagesDirectory, 'index.html'), resolve(pagesDirectory, '404.html'));
