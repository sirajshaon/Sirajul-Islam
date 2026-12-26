/*! Taka Journal — © 2026 Sirajul Islam <siraj.shaon@gmail.com>. All rights reserved. */
const C='tj-v36';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','style.css?v=36','app.js?v=36','firebase-config.js?v=36','manifest.json','lib/fonts/manrope-latin-wght-normal.woff2','lib/fonts/noto-bn-400.woff2','lib/fonts/noto-bn-700.woff2','lib/html2canvas.min.js','lib/jspdf.umd.min.js']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
