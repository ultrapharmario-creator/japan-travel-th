'use strict';
importScripts('./offline-assets.js');
const CACHE_PREFIX = 'mandarin-offline-';
const CACHE_NAME = CACHE_PREFIX + OFFLINE_VERSION;
const base = self.registration.scope;
const absolute = path => new URL(path, base).href;
const READY_KEY = absolute('__offline_ready__');
const allowed = new Set(OFFLINE_FILES.map(absolute));
let downloading = null;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
async function ready(cache) {
 if (!await cache.match(READY_KEY)) return false;
 const keys = new Set((await cache.keys()).map(r => r.url));
 return OFFLINE_FILES.every(path => keys.has(absolute(path)));
}
async function download(send) {
 const cache = await caches.open(CACHE_NAME);
 let done = 0;
 let cursor = 0;
 send({type:'PROGRESS', done, total:OFFLINE_FILES.length});
 async function next() {
  while (cursor < OFFLINE_FILES.length) {
   const path = OFFLINE_FILES[cursor++];
   const url = absolute(path);
   if (!await cache.match(url)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    let response;
    try { response = await fetch(url, {cache:'reload', signal:controller.signal}); }
    finally { clearTimeout(timer); }
    if (!response.ok || response.status !== 200) throw new Error('Download failed: ' + path);
    await cache.put(url, response);
   }
   send({type:'PROGRESS', done:++done, total:OFFLINE_FILES.length});
  }
 }
 // Wait for all workers even on failure, so a retry never races a previous download.
 const results = await Promise.allSettled(Array.from({length:4}, next));
 if (results.some(r => r.status === 'rejected')) throw new Error('incomplete');
 await cache.put(READY_KEY, new Response(OFFLINE_VERSION));
 if (!await ready(cache)) { await cache.delete(READY_KEY); throw new Error('incomplete'); }
 // Keep the previous complete pack until the new one has finished successfully.
 for (const name of await caches.keys()) if (name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) await caches.delete(name);
 return {type:'DONE', ready:true};
}
self.addEventListener('message', event => {
 const port = event.ports[0];
 if (!port) return;
 const send = data => { try { port.postMessage(data); } catch (_) {} };
 event.waitUntil((async () => {
  try {
   if (event.data.type === 'STATUS') send({type:'STATUS', ready:await ready(await caches.open(CACHE_NAME))});
   if (event.data.type === 'DOWNLOAD') {
    if (!downloading) downloading = download(send).finally(() => { downloading = null; });
    send(await downloading);
   }
  } catch (error) { send({type:'ERROR', message:error.message}); }
 })());
});
async function withRange(request, response) {
 const range = request.headers.get('range');
 if (!range) return response;
 const data = await response.arrayBuffer();
 const match = /^bytes=(\d*)-(\d*)$/.exec(range);
 if (!match || (!match[1] && !match[2])) return new Response(null, {status:416, headers:{'Content-Range':`bytes */${data.byteLength}`}});
 const start = match[1] ? Number(match[1]) : Math.max(0, data.byteLength - Number(match[2]));
 const end = match[1] ? (match[2] ? Math.min(Number(match[2]), data.byteLength - 1) : data.byteLength - 1) : data.byteLength - 1;
 if (start > end || start >= data.byteLength) return new Response(null, {status:416, headers:{'Content-Range':`bytes */${data.byteLength}`}});
 return new Response(data.slice(start, end + 1), {status:206, headers:{'Content-Type':response.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range':`bytes ${start}-${end}/${data.byteLength}`, 'Content-Length':String(end-start+1), 'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET') return;
 const url = new URL(event.request.url);
 if (url.origin !== self.location.origin || !url.href.startsWith(base)) return;
 url.search = ''; url.hash = '';
 // Do not rewrite a different website under this origin into this app.
 if (event.request.mode === 'navigate' && url.pathname !== new URL(base).pathname && url.pathname !== new URL('index.html', base).pathname) return;
 const key = event.request.mode === 'navigate' ? absolute('index.html') : url.href;
 if (!allowed.has(key)) return;
 event.respondWith((async () => {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(key);
  if (cached) return withRange(event.request, cached);
  try { return await fetch(event.request); }
  catch (error) {
   for (const name of await caches.keys()) {
    if (!name.startsWith(CACHE_PREFIX) || name === CACHE_NAME) continue;
    const old = await (await caches.open(name)).match(key);
    if (old) return withRange(event.request, old);
   }
   throw error;
  }
 })());
});
