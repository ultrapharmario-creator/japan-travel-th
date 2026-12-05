'use strict';
const konbiniFoodRows = [
  [
    "肉まん",
    "nikuman",
    "นิคุมัง",
    "ซาลาเปาไส้เนื้อ โดยทั่วไปเป็นไส้หมู"
  ],
  [
    "ピザまん",
    "pizaman",
    "พิซะมัง",
    "ซาลาเปาไส้พิซซ่า"
  ],
  [
    "あんまん",
    "anman",
    "อัมมัง",
    "ซาลาเปาไส้ถั่วแดง"
  ],
  [
    "からあげ",
    "karaage",
    "คะระอะเกะ",
    "ไก่ทอดญี่ปุ่น"
  ],
  [
    "おでん",
    "oden",
    "โอะเด็ง",
    "โอเด้ง / อาหารต้มในน้ำซุป"
  ],
  [
    "サンドイッチ",
    "sandoicchi",
    "ซันโดะอิตจิ",
    "แซนด์วิช"
  ],
  [
    "肉まんを一つください。",
    "Nikuman o hitotsu kudasai.",
    "นิคุมัง โอะ ฮิโตะทสึ คุดะไซ",
    "ขอนิคุมังหนึ่งลูกครับ/ค่ะ"
  ],
  [
    "ピザまんを一つください。",
    "Pizaman o hitotsu kudasai.",
    "พิซะมัง โอะ ฮิโตะทสึ คุดะไซ",
    "ขอซาลาเปาไส้พิซซ่าหนึ่งลูกครับ/ค่ะ"
  ],
  [
    "あんまんを二つください。",
    "Anman o futatsu kudasai.",
    "อัมมัง โอะ ฟุตะทสึ คุดะไซ",
    "ขอซาลาเปาไส้ถั่วแดงสองลูกครับ/ค่ะ"
  ],
  [
    "からあげを一パックください。",
    "Karaage o ippakku kudasai.",
    "คะระอะเกะ โอะ อิปปักคุ คุดะไซ",
    "ขอไก่ทอดหนึ่งแพ็กครับ/ค่ะ"
  ],
  [
    "おでんの大根を一つください。",
    "Oden no daikon o hitotsu kudasai.",
    "โอะเด็ง โนะ ไดคง โอะ ฮิโตะทสึ คุดะไซ",
    "ขอหัวไชเท้าในโอเด้งหนึ่งชิ้นครับ/ค่ะ"
  ],
  [
    "このサンドイッチを一つください。",
    "Kono sandoicchi o hitotsu kudasai.",
    "โคะโนะ ซันโดะอิตจิ โอะ ฮิโตะทสึ คุดะไซ",
    "ขอแซนด์วิชห่อนี้หนึ่งห่อครับ/ค่ะ"
  ],
  [
    "肉まんとピザまんを二つずつください。",
    "Nikuman to pizaman o futatsu zutsu kudasai.",
    "นิคุมัง โตะ พิซะมัง โอะ ฟุตะทสึ ซุทสึ คุดะไซ",
    "ขอนิคุมังกับซาลาเปาไส้พิซซ่าอย่างละสองลูก รวมสี่ลูกครับ/ค่ะ"
  ],
  [
    "肉まんはありますか。",
    "Nikuman wa arimasu ka.",
    "นิคุมัง วะ อะริมัสกะ",
    "มีนิคุมังไหมครับ/คะ"
  ]
];
const konbiniFoodTips = [
  "โดยทั่วไปเป็นไส้หมู แต่สูตรขึ้นอยู่กับสินค้า ถ้างดหมูให้ถามส่วนผสมก่อนซื้อ",
  "ไส้มักมีชีสและซอสมะเขือเทศ อาจมีเนื้อสัตว์ด้วย ชื่อพิซซ่าไม่ได้บอกส่วนผสมทั้งหมด",
  "ไส้ถั่วแดงหวาน ต่างจากซาลาเปาไส้เนื้อ",
  "ภาพเป็นไก่ทอดบรรจุถาดหนึ่งแพ็ก บางร้านขายตามขนาดหรือจำนวนชิ้น ให้สั่งตามป้าย",
  "เลือกชิ้นที่ต้องการในหม้อ เช่น หัวไชเท้า ไข่ หรือชิกุวะ ภาพเป็นตัวอย่างหลายชนิดในน้ำซุป",
  "ภาพตัวอย่างมีไข่ แฮม และผัก ไส้แต่ละห่อไม่เหมือนกัน ให้ตรวจฉลาก"
];
function konbiniFoodCard(index) {
 const r=konbiniFoodRows[index];
 return `<article class="restaurant-line">${index<6?`<div class="konbini-food-picture" role="img" aria-label="${r[3]}" style="background-position:${(index%3)*50}% ${Math.floor(index/3)*100}%"></div>`:''}<p class="jp" lang="ja">${r[0]}</p><p class="romaji">${r[1]}</p><p class="reading">${r[2]}</p><p>${r[3]}</p>${index<6?`<p class="word-tip">${konbiniFoodTips[index]}</p>`:''}<button class="listen" data-word="${konbiniFoodStart+index}">◖)) ฟังคำ / ประโยคนี้</button></article>`;
}
function konbiniFoodMarkup(){return `<section id="level-eight" class="lesson-level" hidden aria-labelledby="konbini-food-heading"><h2 id="konbini-food-heading">เลเวล 8 · อาหารร้านสะดวกซื้อ</h2><p class="lesson-lead">รู้จักซาลาเปาแต่ละไส้ ของทอด และโอเด้ง แล้วฝึกสั่งที่เคาน์เตอร์</p><section class="pointing-box"><h3>1 · ดูภาพและจำชื่ออาหาร</h3><div class="restaurant-dialogue">${konbiniFoodRows.slice(0,6).map((_,i)=>konbiniFoodCard(i)).join('')}</div></section><section class="pointing-box"><h3>2 · ลองสั่งซื้อทีละอย่าง</h3><p>ชื่ออาหาร + を (o) + จำนวน + ください (kudasai) = ขออาหารตามจำนวน · 一つ (hitotsu) = หนึ่งอัน · 二つ (futatsu) = สองอัน · 一パック (ippakku) = หนึ่งแพ็ก</p><div class="restaurant-dialogue">${konbiniFoodRows.slice(6,12).map((_,i)=>konbiniFoodCard(i+6)).join('')}</div></section><section class="pointing-box"><h3>3 · สั่งอย่างละสอง และถามว่ามีไหม</h3><div class="restaurant-dialogue">${konbiniFoodCard(12)}${konbiniFoodCard(13)}</div><p class="lesson-note">二つずつ (futatsu zutsu) = อย่างละสอง ถ้าเลือกซาลาเปาสองชนิด จะได้ 2 + 2 = 4 ลูก<br>はありますか (wa arimasu ka) = มี…ไหม ใช้ถามสินค้าก่อนสั่ง</p></section><p class="lesson-note">ภาพเป็นตัวอย่างสินค้า ส่วนผสมและวิธีขายต่างกันในแต่ละร้าน ถ้าต้องงดเนื้อหรือส่วนผสม ให้ใช้คำถามในเลเวล 7 · คำอ่านไทยเป็นเสียงโดยประมาณ ควรฟัง MP3 คู่กัน</p></section>`}
