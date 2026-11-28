const CACHE = 'teach-me-linux-static-v5';
const SHELL = ['./','./index.html','./linux.html','./icons/teach-me.svg','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./it/index.html','./it/app.js','./it/engine.js','./it/workplace.js','./it/curriculum-foundations.js','./it/curriculum-infrastructure.js','./it/curriculum-professional.js','./it/curriculum-languages.js'];
const BASE = new URL(self.registration.scope);
const homePath = new URL('./index.html', BASE).pathname;
const linuxPath = new URL('./linux.html', BASE).pathname;
const itPath = new URL('./it/index.html', BASE).pathname;
const assets = new Set(SHELL.map(p => new URL(p, BASE).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('teach-me-linux-') && key!==CACHE).map(key=>caches.delete(key)))),self.clients.claim()]));
});
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==BASE.origin)return;
  if(req.mode==='navigate'){
    const key=(url.pathname===BASE.pathname||url.pathname===homePath)?'./index.html':url.pathname===linuxPath?'./linux.html':(url.pathname===itPath||url.pathname===new URL('./it/',BASE).pathname)?'./it/index.html':null;
    if(key)event.respondWith(fetch(req).catch(async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL(key,BASE).href))||Response.error();}));
    return;
  }
  if(assets.has(url.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(req)).then(cached=>cached||fetch(req)));
});