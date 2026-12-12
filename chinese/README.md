# Mandarin · จีนพร้อมเที่ยว
เว็บแยกภายใต้ `/chinese/` สำหรับคนไทยเรียนจีนกลางอักษรตัวย่อ 8 บท 94 รายการ พร้อมพินอินวรรณยุกต์ คำอ่านไทย เสียง MP3 `zh-CN-XiaoxiaoNeural` ภาพ ค้นหา ประโยคโปรด แบบทดสอบ 10 ข้อ และเกมสถานการณ์ในร้าน 8 ข้อ

บทเรียน: คำพื้นฐาน/วรรณยุกต์, ชี้ของและขอซื้อ, ร้านอาหาร/ช้อนตะเกียบ, กาแฟ S/M/L ร้อนเย็น, เปลี่ยนนม/หวานน้อย/ถามราคาเพิ่ม, นับ 1–12/ลักษณนาม/อย่างละ, เนื้อสัตว์และส่วนผสม/แม่ฉันไม่กิน, อาหารร้านสะดวกซื้อ

คำอ่านไทยเป็นเสียงประมาณ พินอินบางตัวอย่างแสดงการเปลี่ยนเสียงของ 一 และ 不 ภาพใช้ชุดภาพต้นฉบับจากเว็บญี่ปุ่นเป็นภาพประกอบสถานการณ์ ไม่ใช่ภาพยืนยันส่วนผสมของสินค้าจีน

เปิดด้วย HTTP static server ที่ root ของ repository แล้วไป `/chinese/` ใช้ HTTPS บน GitHub Pages สำหรับ service worker กดดาวน์โหลดทุกบทและรอจนครบก่อนเปิดโหมดเครื่องบิน ข้อมูลและ cache แยกจากเว็บญี่ปุ่น ต้องดาวน์โหลดภายในเว็บจีนด้วย

แก้เนื้อหาใน `lessons.json` แล้วสร้าง `data.js` ให้ตรงกัน เสียงอยู่ใน `audio/phrase-ID.mp3` จากนั้นรัน `python tools/build-offline.py` ก่อน commit ทุกครั้งเมื่อแก้ไฟล์เว็บ/ภาพ/เสียง รัน browser regression ด้วย `node tools/test-site.cjs`

## Pronunciation replacements
IDs 9 and 65 use versioned `phrase-ID-na-v2.mp3` standard-Mandarin recordings from gTTS to match the displayed nàge. The lesson notes also explain colloquial nèige. Explicit audio paths in `lessons.json`/`data.js` prevent old MP3 cache reuse. The regression test verifies both corrected audio paths offline. Existing files are retained for older downloaded app versions.
