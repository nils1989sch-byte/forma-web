// Forma ist nach /forma/ umgezogen: dieser Service Worker räumt den alten Zwischenspeicher weg
// und schickt offene Fenster zur neuen Adresse.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://nils1989sch-byte.github.io/forma/');
  })());
});
