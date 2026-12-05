'use strict';
(() => {
 const button = document.querySelector('#offline-download');
 const status = document.querySelector('#offline-status');
 const progress = document.querySelector('#offline-progress');
 let busy = false;
 let registration;
 function show(text) { status.textContent = text; }
 async function worker() {
  registration = registration || await navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'});
  await navigator.serviceWorker.ready;
  return registration.active || navigator.serviceWorker.controller;
 }
 async function request(type, onProgress) {
  const target = await worker();
  return new Promise((resolve, reject) => {
   const channel = new MessageChannel();
   let timer;
   const resetTimer = () => { clearTimeout(timer); timer = setTimeout(() => { channel.port1.close(); reject(new Error('timeout')); }, 90000); };
   resetTimer();
   channel.port1.onmessage = ({data}) => {
    resetTimer();
    if (data.type === 'PROGRESS') { onProgress?.(data); return; }
    clearTimeout(timer); channel.port1.close();
    if (data.type === 'ERROR') reject(new Error(data.message)); else resolve(data);
   };
   target.postMessage({type}, [channel.port2]);
  });
 }
 async function check() {
  if (busy) return;
  try {
   const result = await request('STATUS');
   if (result.ready) {
    show('พร้อมใช้แบบออฟไลน์ครบทุกบท ภาพและเสียงแล้ว • ลองเปิดโหมดเครื่องบินแล้วโหลดหน้านี้ใหม่ก่อนเดินทาง');
    button.textContent = 'ตรวจและดาวน์โหลดซ้ำ';
   } else {
    show(navigator.onLine ? 'ยังไม่ได้ดาวน์โหลดครบ • ใช้ Wi-Fi แล้วกดดาวน์โหลด เปิดหน้านี้ค้างไว้จนเสร็จ' : 'ขณะนี้ไม่มีอินเทอร์เน็ต และยังไม่ได้ดาวน์โหลดบทเรียนครบ');
    button.textContent = 'ดาวน์โหลดทุกบทพร้อมภาพและเสียง';
   }
  } catch (_) { show('เริ่มระบบออฟไลน์ไม่สำเร็จ กรุณาเปิดผ่าน Safari หรือ Chrome แล้วลองอีกครั้ง'); }
 }
 if (!('serviceWorker' in navigator) || !('caches' in window) || !window.isSecureContext) {
  button.disabled = true;
  show('โหมดออฟไลน์ต้องเปิดเว็บไซต์ผ่าน HTTPS ใน Safari หรือ Chrome');
  return;
 }
 button.addEventListener('click', async () => {
  if (busy) return;
  busy = true; button.disabled = true; progress.hidden = false; progress.value = 0;
  show('กำลังเตรียมดาวน์โหลด กรุณาเปิดหน้านี้ค้างไว้…');
  try {
   const result = await request('DOWNLOAD', data => {
    progress.max = data.total; progress.value = data.done;
    show(`กำลังดาวน์โหลด ${data.done} / ${data.total} ไฟล์ (${Math.floor(data.done / data.total * 100)}%) • เปิดหน้านี้ค้างไว้`);
   });
   if (!result.ready) throw new Error('incomplete');
   let persistent = false;
   try { persistent = await navigator.storage?.persist?.() || false; } catch (_) {}
   show('ดาวน์โหลดครบแล้ว ใช้บทเรียน ภาพ และเสียงได้โดยไม่ต้องมีเน็ต • ลองเปิดโหมดเครื่องบินแล้วโหลดหน้าใหม่' + (persistent ? '' : ' • เบราว์เซอร์อาจลบข้อมูลเมื่อพื้นที่เครื่องเต็ม'));
   button.textContent = 'ตรวจและดาวน์โหลดซ้ำ';
  } catch (_) {
   show('ดาวน์โหลดยังไม่ครบ กรุณาตรวจอินเทอร์เน็ตและพื้นที่ว่าง แล้วกดลองอีกครั้ง ระบบจะดาวน์โหลดต่อจากไฟล์ที่มีแล้ว');
   button.textContent = 'ลองดาวน์โหลดต่ออีกครั้ง';
  } finally { busy = false; button.disabled = false; progress.hidden = true; }
 });
 window.addEventListener('online', check);
 window.addEventListener('offline', check);
 navigator.serviceWorker.addEventListener('controllerchange', check);
 check();
})();
