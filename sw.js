// Crumble Jar moved to the Offline Arcade. This worker removes itself and its cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('crumblejar')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://stanleybak.github.io/offline-arcade/');
})()));
