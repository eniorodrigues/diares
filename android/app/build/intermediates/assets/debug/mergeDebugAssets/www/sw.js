/* Service worker do diares.
   Estratégia: o app shell é pré-cacheado na instalação e servido do cache.
   Navegações usam a rede primeiro (para pegar versões novas) e caem para o
   cache quando estiver offline. Suba VERSAO a cada release para invalidar. */

const VERSAO = 'diares-v13';

const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    // addAll falha inteiro se um item falhar; adiciona um a um para ser tolerante.
    await Promise.all(SHELL.map(url =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter(n => n !== VERSAO).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: rede primeiro, cache como reserva offline.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const resp = await fetch(req);
        // Só guarda resposta boa: cachear um 404/500 envenenaria o offline,
        // fazendo o app abrir numa página de erro sem rede.
        if (resp && resp.ok && !resp.redirected) {
          const cache = await caches.open(VERSAO);
          await cache.put('./index.html', resp.clone());
        }
        return resp;
      } catch {
        const cache = await caches.open(VERSAO);
        return (await cache.match('./index.html')) || (await cache.match('./')) ||
          new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })());
    return;
  }

  // Demais recursos: cache primeiro, revalidando em segundo plano.
  event.respondWith((async () => {
    const cache = await caches.open(VERSAO);
    const cacheado = await cache.match(req);

    const revalidar = fetch(req).then(async resp => {
      if (resp && resp.ok) await cache.put(req, resp.clone());
      return resp;
    }).catch(() => null);

    if (cacheado) {
      // Mantém o service worker vivo até a revalidação terminar; sem isso o
      // navegador pode encerrá-lo antes do cache.put e o arquivo fica velho.
      event.waitUntil(revalidar);
      return cacheado;
    }
    return (await revalidar) ||
      new Response('', { status: 504, statusText: 'Sem conexão' });
  })());
});
