'use strict';
const countingRows = [
  [
    "一つ",
    "hitotsu",
    "ฮิโตะทสึ",
    "1 อัน / ที่",
    "ひとつ"
  ],
  [
    "二つ",
    "futatsu",
    "ฟุตะทสึ",
    "2 อัน / ที่",
    "ふたつ"
  ],
  [
    "三つ",
    "mittsu",
    "มิตสึ",
    "3 อัน / ที่",
    "みっつ"
  ],
  [
    "四つ",
    "yottsu",
    "ยตสึ",
    "4 อัน / ที่",
    "よっつ"
  ],
  [
    "五つ",
    "itsutsu",
    "อิทสึทสึ",
    "5 อัน / ที่",
    "いつつ"
  ],
  [
    "六つ",
    "muttsu",
    "มุตสึ",
    "6 อัน / ที่",
    "むっつ"
  ],
  [
    "七つ",
    "nanatsu",
    "นะนะทสึ",
    "7 อัน / ที่",
    "ななつ"
  ],
  [
    "八つ",
    "yattsu",
    "ยัตสึ",
    "8 อัน / ที่",
    "やっつ"
  ],
  [
    "九つ",
    "kokonotsu",
    "โคะโคะโนะทสึ",
    "9 อัน / ที่",
    "ここのつ"
  ],
  [
    "十",
    "too",
    "โท (เสียงยาว)",
    "10 อัน / ที่",
    "とお"
  ],
  [
    "いくつ",
    "ikutsu",
    "อิคุทสึ",
    "กี่อัน / กี่ที่",
    "いくつ"
  ],
  [
    "いくつご用意しますか。",
    "Ikutsu goyoui shimasu ka.",
    "อิคุทสึ โกะโยอิ ชิมัสกะ",
    "ให้เตรียมกี่อันครับ/คะ",
    "いくつごよういしますか。"
  ],
  [
    "ケーキを一つください。",
    "Keeki o hitotsu kudasai.",
    "เคคิ โอะ ฮิโตะทสึ คุดะไซ",
    "ขอเค้กหนึ่งชิ้นครับ/ค่ะ",
    "ケーキをひとつください。"
  ],
  [
    "ケーキを二つください。",
    "Keeki o futatsu kudasai.",
    "เคคิ โอะ ฟุตะทสึ คุดะไซ",
    "ขอเค้กสองชิ้นครับ/ค่ะ",
    "ケーキをふたつください。"
  ],
  [
    "ケーキを三つください。",
    "Keeki o mittsu kudasai.",
    "เคคิ โอะ มิตสึ คุดะไซ",
    "ขอเค้กสามชิ้นครับ/ค่ะ",
    "ケーキをみっつください。"
  ],
  [
    "ケーキを十ください。",
    "Keeki o too kudasai.",
    "เคคิ โอะ โท คุดะไซ",
    "ขอเค้กสิบชิ้นครับ/ค่ะ",
    "ケーキをとおください。"
  ]
];
function countingCard(index) {
 const r=countingRows[index];
 return `<article class="restaurant-line">${index<10?`<img src="assets/counting-${index+1}.svg" width="360" height="220" loading="lazy" alt="เค้ก ${index+1} ชิ้น นับทีละชิ้นจากซ้ายไปขวา"><strong>${index+1} อัน / ที่</strong>`:''}<p class="jp" lang="ja">${r[0]}</p><p class="romaji">${r[1]}</p><p class="reading">${r[2]}</p><p>${r[3]}</p><button class="listen" data-word="${countingStart+index}">◖)) ฟัง ${r[1]}</button></article>`;
}
function countingMarkup() {
 return `<section id="level-six" class="lesson-level" hidden aria-labelledby="counting-heading"><h2 id="counting-heading">เลเวล 6 · นับสิ่งของ 1–10</h2><p class="lesson-lead">จาก 一つ (hitotsu) ถึง 十 (too) · ดูภาพเค้ก นับจำนวน แล้วฟังและพูดตาม</p>
 <section class="pointing-box"><h3>1 · จำจำนวนจากภาพ</h3><p class="lesson-note">ชุดนี้ใช้สำหรับนับสิ่งของทั่วไปและสั่งอาหารบางอย่าง ไม่ใช้แทนการนับคนทุกกรณี และภาษาญี่ปุ่นมีลักษณนามอื่นตามชนิดของสิ่งของ</p><div class="restaurant-dialogue counting-grid">${countingRows.slice(0,10).map((_,i)=>countingCard(i)).join('')}</div><p class="lesson-note">เสียง っ (จังหวะหยุดสั้น) ใน 三つ (mittsu), 四つ (yottsu), 六つ (muttsu), 八つ (yattsu) ต้องหยุดก่อนเสียง tsu เล็กน้อย · 十 (too) อ่าน “โท” ยาวสองจังหวะ และไม่มี つ (tsu) ท้ายคำ</p></section>
 <section class="pointing-box"><h3>2 · ถามว่ากี่อัน แล้วตอบด้วยจำนวน</h3><div class="restaurant-dialogue">${countingCard(10)}${countingCard(11)}</div><p>พนักงานถาม いくつご用意しますか (Ikutsu goyoui shimasu ka) → ถ้าต้องการสองอัน ตอบ 二つ (futatsu) แล้วเติม お願いします (onegaishimasu) เพื่อให้สุภาพได้</p></section>
 <section class="pointing-box"><h3>3 · ลองสั่งเค้ก 1 / 2 / 3 / 10 ชิ้น</h3><p>ชื่อสิ่งของ + を (o) + จำนวน + ください (kudasai) = ขอสิ่งของตามจำนวนนั้น<br>เช่น ケーキ (keeki) = เค้ก เปลี่ยนเฉพาะจำนวนเพื่อฝึกสั่งหลายชิ้น</p><div class="restaurant-dialogue">${countingRows.slice(12).map((_,i)=>countingCard(i+12)).join('')}</div></section>
 <section class="pointing-box"><h3>4 · แยก “สิ่งของ” กับ “คน”</h3><p>二つ (futatsu) = สองอัน / สองที่ · 二人 (futari) = สองคน<br>เข้าร้านสองคนใช้ 二人です (Futari desu) ส่วนขอเค้กสองชิ้นใช้ ケーキを二つください (Keeki o futatsu kudasai)</p><p class="lesson-note">คำอ่านไทยเป็นเสียงโดยประมาณ ควรฝึกคู่กับ MP3 · สระยาวของ 十 (too) เขียน too หรือ tō ได้</p></section></section>`;
}
