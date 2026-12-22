// Eski sürümün önbelleğini temizler ve kendini kaldırır.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('emre-ai')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
