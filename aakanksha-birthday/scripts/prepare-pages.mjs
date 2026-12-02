import { cpSync, copyFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repositoryDirectory = resolve(projectDirectory, '..');
const buildDirectory = resolve(projectDirectory, 'dist/aakanksha-birthday/browser');

for (const name of readdirSync(repositoryDirectory)) {
  if (/^(main|styles|chunk)-.*\.(js|css)$/.test(name)) {
    rmSync(resolve(repositoryDirectory, name), { force: true });
  }
}

for (const name of readdirSync(buildDirectory)) {
  rmSync(resolve(repositoryDirectory, name), { recursive: true, force: true });
}

cpSync(buildDirectory, repositoryDirectory, { recursive: true });
copyFileSync(resolve(repositoryDirectory, 'index.html'), resolve(repositoryDirectory, '404.html'));
