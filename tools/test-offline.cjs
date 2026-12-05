const {chromium}=require('playwright');const assert=require('assert');
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const files=JSON.parse(fs.readFileSync(path.join(root,'offline-assets.js'),'utf8').split('const OFFLINE_FILES = ')[1].trim().replace(/;$/, ''));
let fail=true;
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/__allow'){fail=false;res.end('ok');return;}
 if(fail&&url.pathname.endsWith('/audio/phrase-275.mp3')){res.writeHead(503);res.end();return;}
 const rel=decodeURIComponent(url.pathname).replace(/^\/japan-travel-th\//,'')||'index.html';
 const target=path.resolve(root,rel);
 if(!target.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
 try{const data=fs.readFileSync(target);const types={'.js':'application/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.mp3':'audio/mpeg','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end(data);}catch(_){res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const context=await browser.newContext();let page=await context.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message));const base=origin+'/japan-travel-th/';
 await page.goto(base);await page.waitForFunction(()=>navigator.serviceWorker.controller);
 await page.locator('#offline-download').click();await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('ดาวน์โหลดยังไม่ครบ'),{},{timeout:90000});
 assert(!await page.evaluate(async()=>{const name=(await caches.keys()).find(n=>n.startsWith('tabi-offline-'));return !!await(await caches.open(name)).match(new URL('__offline_ready__',location.href).href)}));
 console.log('PASS failed download never reports ready');
 await context.request.get(origin+'/__allow');await page.locator('#offline-download').click();await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.startsWith('ดาวน์โหลดครบแล้ว'),{},{timeout:90000});
 const cacheCount=await page.evaluate(async()=>{const names=await caches.keys();const c=await caches.open(names.find(n=>n.startsWith('tabi-offline-')));return(await c.keys()).length});assert.equal(cacheCount,files.length+1);
 console.log(`PASS retry completes all ${files.length} files`);
 await context.setOffline(true);await page.close();page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'?v=offline-flight');await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('พร้อมใช้แบบออฟไลน์'));
 for(let i=1;i<=8;i++){await page.locator(`[data-lesson-level="${i}"]`).click();assert.equal(await page.locator('.lesson-level:visible').count(),1)}
 await page.locator('[data-word="289"]').click();await page.waitForFunction(()=>document.querySelector('#audio-player').duration>0);await page.waitForFunction(()=>!document.querySelector('#audio-player').paused);
 console.log(await page.evaluate(async()=>{for(let id=276;id<=289;id++){const a=new Audio('audio/phrase-'+id+'.mp3');await new Promise((ok,bad)=>{a.onloadedmetadata=ok;a.onerror=()=>bad(Error('audio '+id));a.load()});if(!(a.duration>0))throw Error('empty audio')}return 'PASS all 14 new MP3s decode offline'}));
 const ranges=await page.evaluate(async()=>{const r=await fetch('audio/phrase-275.mp3?v=4',{headers:{Range:'bytes=0-99'}});const bad=await fetch('audio/phrase-275.mp3',{headers:{Range:'bytes=99999999-'}});return {status:r.status,len:(await r.arrayBuffer()).byteLength,range:r.headers.get('content-range'),bad:bad.status}});assert.equal(ranges.status,206);assert.equal(ranges.len,100);assert.equal(ranges.bad,416);
 console.log('PASS fresh offline tab, query URL, 8 levels, MP3 playback and byte ranges');
 assert.equal(await page.locator('#level-eight .restaurant-line').count(),14);
 const image=await page.evaluate(async()=>{let img=new Image();img.src='assets/konbini-food.webp';await img.decode();return img.naturalWidth});assert(image>0);
 for(const width of[390,1280]){await page.setViewportSize({width,height:900});assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));await page.locator('.offline-box').screenshot({path:`/tmp/tabi-offline-${width}.png`})}
 await page.reload();await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('พร้อมใช้แบบออฟไลน์'));assert.deepEqual(errors,[]);console.log('PASS offline images, repeat reload, mobile/desktop, no JS errors');await browser.close();await new Promise(resolve=>server.close(resolve));
})().catch(e=>{console.error(e);process.exit(1)});
