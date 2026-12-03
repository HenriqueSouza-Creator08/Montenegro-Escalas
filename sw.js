// sw.js — Service Worker da Viação Montenegro (notificações push)
// Coloque este arquivo na RAIZ do site, ao lado do index.html.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data.json(); }
  catch (e) { d = { title: 'Viação Montenegro', body: event.data ? event.data.text() : '' }; }

  event.waitUntil(
    self.registration.showNotification(d.title || 'Viação Montenegro', {
      body: d.body || '',
      icon: 'icon-192.png',   // ajuste para o nome do seu ícone (o mesmo do manifest.json)
      badge: 'icon-192.png',
      tag: d.tag || undefined,          // mesma tag = a notificação nova substitui a antiga
      renotify: !!d.tag,
      data: { url: d.url || './' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const alvo = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lista) => {
      for (const c of lista) { if ('focus' in c) return c.focus(); }
      return self.clients.openWindow(alvo);
    })
  );
});
