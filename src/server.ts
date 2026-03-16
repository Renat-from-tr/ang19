import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import bootstrap from './main.server';
import { PRERENDER_VARIANT_TOKEN } from './app/platform-variant';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const app = express();
const commonEngine = new CommonEngine();

// Read prerendered routes
const routesFile = join(process.cwd(), 'routes.txt');
const prerenderedRoutes = readFileSync(routesFile, 'utf8')
  .split('\n')
  .map(line => line.trim())
  .filter(line => line);

// Function to get site state
function getSiteState(): Record<string, string> {
  return {
    AUTH_ENDPOINT: process.env['AUTH_ENDPOINT'] || 'https://sso.ingos.ru',
    API_ENDPOINT: process.env['API_ENDPOINT'] || 'https://www.ingos.ru',
    ASPNETCORE_ENVIRONMENT: process.env['ASPNETCORE_ENVIRONMENT'] || 'Prod'
  };
}

// Update (or insert) TransferState JSON in prerendered HTML.
function mergeTransferState(html: string, env: Record<string, string>): string {
  const transferRegex = /<script\s+id="TRANSFER_STATE"\s+type="application\/json">([\s\S]*?)<\/script>/;
  const match = html.match(transferRegex);

  if (!match) {
    // If TransferState is missing, do not insert a new one — Angular should provide it.
    return html;
  }

  try {
    const existing = JSON.parse(match[1]);
    let changed = false;

    for (const key of Object.keys(env)) {
      const existingValue = existing[key];
      const envValue = env[key];
      if (existingValue !== envValue) {
        existing[key] = envValue;
        changed = true;
      }
    }

    if (changed) {
      const mergedJson = JSON.stringify(existing);
      return html.replace(match[0], `<script id="TRANSFER_STATE" type="application/json">${mergedJson}</script>`);
    }
  } catch {
    // Parsing failed; leave HTML unchanged.
  }

  return html;
}

// Serve static files from /browser
app.get('*.*', express.static(browserDistFolder, {
  maxAge: '1y'
}));

function isMobileRequest(req: express.Request): boolean {
  const ua = (req.headers['user-agent'] ?? '').toString();
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

// Build per-route HTML cache at startup: read files once, patch TransferState once.
// Env vars are stable within a pod's lifetime — on restart the cache rebuilds automatically.
const htmlCache = new Map<string, string>();
const siteState = getSiteState();

for (const route of prerenderedRoutes) {
  const folder = route === '/' ? '' : route.slice(1);
  const variants: Array<[string, string]> = [
    ['desktop', join(browserDistFolder, folder, 'index.html')],
    ['mobile',  join(browserDistFolder, folder, 'index.mobile.html')],
  ];
  for (const [, filePath] of variants) {
    if (existsSync(filePath)) {
      htmlCache.set(filePath, mergeTransferState(readFileSync(filePath, 'utf8'), siteState));
    }
  }
}

// Handle prerendered routes
app.get('*', (req, res, next) => {
  const path = req.path;
  if (prerenderedRoutes.includes(path)) {
    const isMobile = isMobileRequest(req);
    const folder = path === '/' ? '' : path.slice(1);
    const primaryPath = join(browserDistFolder, folder, isMobile ? 'index.mobile.html' : 'index.html');
    const fallbackPath = join(browserDistFolder, folder, 'index.html');
    const fullPath = isMobile && !htmlCache.has(primaryPath) ? fallbackPath : primaryPath;

    const html = htmlCache.get(fullPath);
    if (html) {
      res.send(html);
    } else {
      next(new Error(`Prerendered file not found: ${fullPath}`));
    }
  } else {
    // SSR for non-prerendered routes
    const { protocol, originalUrl, baseUrl, headers } = req;

    const isMobile = isMobileRequest(req);

    commonEngine
      .render({
        bootstrap,
        documentFilePath: join(browserDistFolder, 'index.html'),
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [
          { provide: 'REQUEST', useValue: req },
          { provide: 'RESPONSE', useValue: res },
          { provide: PRERENDER_VARIANT_TOKEN, useValue: isMobile ? 'mobile' : 'desktop' },
        ],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  }
});

// Export for post-build render script.
// Uses a dedicated engine with allowedHosts: localhost is needed for prerender URLs.
const prerenderEngine = new CommonEngine({ allowedHosts: ['localhost'] });

export async function renderRoute(route: string, variant: 'desktop' | 'mobile'): Promise<string> {
  return prerenderEngine.render({
    bootstrap,
    documentFilePath: join(browserDistFolder, 'index.html'),
    url: `http://localhost${route}`,
    publicPath: browserDistFolder,
    providers: [{ provide: PRERENDER_VARIANT_TOKEN, useValue: variant }],
  });
}

// Start server
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}
