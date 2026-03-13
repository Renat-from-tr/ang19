import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FileSystemCacheHandler, ISRHandler } from '@rx-angular/isr/server';
import bootstrap from './main.server';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtml = join(serverDistFolder, 'index.server.html');

const app = express();
const commonEngine = new CommonEngine({
  // Разрешённые хосты для SSR-рендера (защита от SSRF).
  // Для prod добавьте реальный домен: ['example.com']
  allowedHosts: (process.env['ALLOWED_HOSTS'] ?? 'localhost').split(','),
});

//  ISR setup
// Дисковый кеш: HTML-файлы сохраняются в папку isr-cache рядом с dist/server.
// При перезапуске сервера кеш сохраняется, в отличие от InMemoryCache.
const cacheFolder = join(serverDistFolder, '..', 'isr-cache');

const isr = new ISRHandler({
  indexHtml,
  invalidateSecretToken: process.env['ISR_INVALIDATE_TOKEN'] ?? null,
  cache: new FileSystemCacheHandler({
    cacheFolderPath: cacheFolder,
  }),
  commonEngine,
  bootstrap,
  serverDistFolder,
  browserDistFolder,
  enableLogging: process.env['NODE_ENV'] !== 'production',
  backgroundRevalidation: true,
});

// �������� ��� ������ ����������� ����:
// POST /api/invalidate-isr  { "secret": "<ISR_INVALIDATE_TOKEN>", "urlsToInvalidate": ["/news"] }
// Статические файлы (JS, CSS, assets) — ПЕРЕД ISR-обработчиками,
// иначе запросы к бандлам попадут в ISR и app-root останется пустым
app.get('*.*', express.static(browserDistFolder, { maxAge: '1y' }));

app.post('/api/invalidate-isr', async (req, res) => {
  await isr.invalidate(req, res);
});

// ����� �������������� HTML (���� ���� ���������� ���)
app.get('/**', async (req, res, next) => {
  await isr.serveFromCache(req, res, next);
});

// �������� ����� Angular Universal � ��������� ��������� � ��� ISR
app.get('/**', async (req, res, next) => {
  await isr.render(req, res, next);
});

//  Start server 
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}
