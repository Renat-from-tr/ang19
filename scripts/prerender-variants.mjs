#!/usr/bin/env node
// Adds mobile prerender variants after a standard ng build.
// Desktop HTML (index.html) is already produced by ng build with ng-server-context="ssg".
// This script only renders index.mobile.html for each route.
//
// Run: node scripts/prerender-variants.mjs

import { spawn } from 'child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const projectRoot = resolve(fileURLToPath(import.meta.url), '..', '..');
const browserDist = join(projectRoot, 'dist', 'angular19-app', 'browser');
const serverDist  = join(projectRoot, 'dist', 'angular19-app', 'server');
const routesFile  = join(projectRoot, 'routes.txt');

function build() {
  return new Promise((resolve, reject) => {
    const child = spawn('npx ng build --configuration production', {
      stdio: 'inherit',
      shell: true,
      cwd: projectRoot,
    });
    child.on('exit', (code) =>
      code === 0 ? resolve() : reject(new Error(`ng build failed with code ${code}`)),
    );
  });
}

const routes = readFileSync(routesFile, 'utf8')
  .split(/\r?\n/)
  .map((r) => r.trim())
  .filter(Boolean);

console.log('Building…');
await build();

// Import AFTER build — server.mjs is AOT-compiled, no JIT issues.
// pathToFileURL handles Windows paths with spaces.
console.log('Loading server bundle…');
const { renderRoute } = await import(pathToFileURL(join(serverDist, 'server.mjs')).href);

// Render only mobile variants — desktop is already handled by ng build (ssg context).
console.log('Rendering mobile variants…');
for (const route of routes) {
  const folder = route === '/' ? '' : route.replace(/^\//, '');
  const outDir  = join(browserDist, folder);
  mkdirSync(outDir, { recursive: true });

  const html = await renderRoute(route, 'mobile');
  writeFileSync(join(outDir, 'index.mobile.html'), html);
  console.log(`  mobile  ${route} → index.mobile.html`);
}

console.log('Done.');
