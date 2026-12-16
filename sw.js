const PREFIX='dmma-shell-'+self.registration.scope+'-';
const CACHE=PREFIX+'1.2.7.1';
const SHELL=['./','./index.html','./style.css','./app.js','./config.js','./manifest.json','./icons/logo.png','./icons/icon-192.png','./icons/icon-512.png'];
const URLS=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!URLS.has(r.url))return;e.respondWith(fetch(r,{cache:'no-cache'}).catch(async()=> (await (await caches.open(CACHE)).match(r))||Response.error()));});
