// Minimal service worker so the site can be installed like an app. Always uses the network, so updates show right away.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
