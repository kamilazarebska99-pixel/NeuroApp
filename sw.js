self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'NeuroApp', body: 'Masz nowe przypomnienie.' };
  event.waitUntil(
    self.registration.showNotification(data.title || 'NeuroApp', {
      body: data.body || '',
      tag: data.tag || 'neuroapp-notif'
    })
  );
});
