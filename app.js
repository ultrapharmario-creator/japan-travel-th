'use strict';
const categories=[['all','✦','ทั้งหมด'],['konbini','🏪','ร้านสะดวกซื้อ'],['basics','👋','คำพื้นฐาน'],['transport','🚃','เดินทาง'],['food','🍜','ร้านอาหาร'],['hotel','🏡','ที่พัก'],['shopping','🛍','ช้อปปิ้ง'],['help','🧭','ขอความช่วยเหลือ']];
const rows=[
['basics','こんにちは','คอนนิจิวะ','สวัสดี'],['basics','ありがとうございます','อะริกาโต โกะไซมัส','ขอบคุณ'],['basics','すみません','ซุมิมาเซ็น','ขอโทษ / ขอรบกวน'],['basics','はい','ไฮ','ใช่ / ครับ / ค่ะ'],['basics','いいえ','อีเอะ','ไม่ใช่'],['basics','日本語がわかりません','นิฮงโกะ กะ วะคะริมะเซ็น','ไม่เข้าใจภาษาญี่ปุ่น'],
['transport','駅はどこですか','เอะคิ วะ โดะโคะ เดสกะ','สถานีอยู่ที่ไหน'],['transport','この電車は東京に行きますか','โคะโนะ เด็นฉะ วะ โตเกียว นิ อิคิมัสกะ','รถไฟขบวนนี้ไปโตเกียวไหม'],['transport','切符を一枚ください','คิปปุ โอะ อิจิไม คุดะไซ','ขอตั๋วหนึ่งใบ'],['transport','空港までお願いします','คูโค มะเดะ โอะเนะไกชิมัส','กรุณาไปส่งที่สนามบิน'],['transport','ここで降ります','โคะโคะ เดะ โอะริมาส','จะลงตรงนี้'],['transport','いくらですか','อิคุระ เดสกะ','ราคาเท่าไหร่'],
['food','メニューをください','เมนิว โอะ คุดะไซ','ขอเมนูหน่อย'],['food','これをください','โคะเระ โอะ คุดะไซ','ขออันนี้'],['food','水をください','มิซุ โอะ คุดะไซ','ขอน้ำหน่อย'],['food','おすすめは何ですか','โอะซุซุเมะ วะ นัน เดสกะ','มีอะไรแนะนำบ้าง'],['food','お会計をお願いします','โอะไคเค โอะ โอะเนะไกชิมัส','ขอเช็กบิล'],['food','卵アレルギーがあります','ทะมะโกะ อะเระรุกี กะ อะริมัส','ฉันแพ้ไข่'],
['hotel','チェックインをお願いします','เช็กคุอิน โอะ โอะเนะไกชิมัส','ขอเช็กอิน'],['hotel','予約しています','โยะยะคุ ชิเตอิมัส','จองไว้แล้ว'],['hotel','荷物を預かってもらえますか','นิโมะทสึ โอะ อะซุคัตเตะ โมะระเอะมัสกะ','ฝากกระเป๋าได้ไหม'],['hotel','朝食は何時ですか','โชโชะคุ วะ นันจิ เดสกะ','อาหารเช้ากี่โมง'],['hotel','Wi-Fiのパスワードは何ですか','ไวไฟ โนะ พะสุวาโดะ วะ นัน เดสกะ','รหัสผ่าน Wi-Fi คืออะไร'],['hotel','チェックアウトは何時ですか','เช็กคุเอาโตะ วะ นันจิ เดสกะ','เช็กเอาต์กี่โมง'],
['shopping','カードで払えますか','คาโดะ เดะ ฮะระเอะมัสกะ','จ่ายด้วยบัตรได้ไหม'],['shopping','免税できますか','เม็นเซ เดะคิมัสกะ','ทำเรื่องยกเว้นภาษีได้ไหม'],['shopping','袋をください','ฟุคุโระ โอะ คุดะไซ','ขอถุงหน่อย'],['shopping','試着してもいいですか','ชิฉะคุ ชิเตะโมะ อี เดสกะ','ลองสวมได้ไหม'],['shopping','小さいサイズはありますか','ชีไซ ไซซุ วะ อะริมัสกะ','มีไซซ์เล็กไหม'],['shopping','見ているだけです','มิเตอิรุ ดะเคะ เดส','ขอดูก่อน'],
['help','トイレはどこですか','โทะอิเระ วะ โดะโคะ เดสกะ','ห้องน้ำอยู่ที่ไหน'],['help','助けてください','ทะสุเคะเตะ คุดะไซ','ช่วยด้วย'],['help','道に迷いました','มิจิ นิ มะโยะอิมะชิตะ','ฉันหลงทาง'],['help','病院はどこですか','เบียวอิน วะ โดะโคะ เดสกะ','โรงพยาบาลอยู่ที่ไหน'],['help','ゆっくり話してください','ยุคคุริ ฮะนะชิเตะ คุดะไซ','ช่วยพูดช้า ๆ'],['help','もう一度お願いします','โม อิจิโดะ โอะเนะไกชิมัส','ขออีกครั้งได้ไหม']];
rows.push(...[["konbini", "いらっしゃいませ", "อิรัชชัยมาเซะ", "ยินดีต้อนรับ"], ["konbini", "お弁当を温めますか", "โอะเบ็นโต โอะ อะตะตะเมะมัสกะ", "ให้อุ่นข้าวกล่องไหม"], ["konbini", "レジ袋はご利用ですか", "เระจิบุคุโระ วะ โกะริโย เดสกะ", "รับถุงใส่สินค้าไหม"], ["konbini", "お箸は何膳お付けしますか", "โอะฮะชิ วะ นันเซ็น โอะทสึเคะชิมัสกะ", "รับตะเกียบกี่คู่"], ["konbini", "お支払いはどうなさいますか", "โอะชิฮะไร วะ โด นะไซมัสกะ", "จะชำระเงินด้วยวิธีไหน"], ["konbini", "レシートはご入用ですか", "เระชีโตะ วะ โกะอิริโย เดสกะ", "ต้องการใบเสร็จไหม"], ["konbini", "このお弁当をください", "โคะโนะ โอะเบ็นโต โอะ คุดะไซ", "ขอข้าวกล่องนี้"], ["konbini", "はい、お願いします", "ไฮ โอะเนะไกชิมัส", "รับครับ/ค่ะ รบกวนด้วย"], ["konbini", "袋はいりません", "ฟุคุโระ วะ อิริมาเซ็น", "ไม่รับถุง"], ["konbini", "お箸を一膳ください", "โอะฮะชิ โอะ อิจิเซ็น คุดะไซ", "ขอตะเกียบหนึ่งคู่"], ["konbini", "カードでお願いします", "คาโดะ เดะ โอะเนะไกชิมัส", "ขอจ่ายด้วยบัตร"], ["konbini", "レシートをください", "เระชีโตะ โอะ คุดะไซ", "ขอใบเสร็จ"]]);
const romaji=["Konnichiwa", "Arigatou gozaimasu", "Sumimasen", "Hai", "Iie", "Nihongo ga wakarimasen", "Eki wa doko desu ka", "Kono densha wa Toukyou ni ikimasu ka", "Kippu o ichimai kudasai", "Kuukou made onegaishimasu", "Koko de orimasu", "Ikura desu ka", "Menyuu o kudasai", "Kore o kudasai", "Mizu o kudasai", "Osusume wa nan desu ka", "Okaikei o onegaishimasu", "Tamago arerugii ga arimasu", "Chekkuin o onegaishimasu", "Yoyaku shite imasu", "Nimotsu o azukatte moraemasu ka", "Choushoku wa nanji desu ka", "Waifai no pasuwaado wa nan desu ka", "Chekkuauto wa nanji desu ka", "Kaado de haraemasu ka", "Menzei dekimasu ka", "Fukuro o kudasai", "Shichaku shite mo ii desu ka", "Chiisai saizu wa arimasu ka", "Mite iru dake desu", "Toire wa doko desu ka", "Tasukete kudasai", "Michi ni mayoimashita", "Byouin wa doko desu ka", "Yukkuri hanashite kudasai", "Mou ichido onegaishimasu"];
romaji.push(...["Irasshaimase", "Obentou o atatamemasu ka", "Rejibukuro wa goriyou desu ka", "Ohashi wa nanzen otsuke shimasu ka", "Oshiharai wa dou nasaimasu ka", "Reshiito wa goiriyou desu ka", "Kono obentou o kudasai", "Hai, onegaishimasu", "Fukuro wa irimasen", "Ohashi o ichizen kudasai", "Kaado de onegaishimasu", "Reshiito o kudasai"]);
rows.push(...[["konbini", "こちらのお弁当ですね。", "โคะจิระ โนะ โอะเบ็นโต เดสเนะ", "รับข้าวกล่องนี้นะคะ"], ["konbini", "かしこまりました。温めます。", "คะชิโคะมะริมะชิตะ อะตะตะเมะมัส", "รับทราบค่ะ จะอุ่นให้ค่ะ"], ["konbini", "袋なしですね。", "ฟุคุโระ นะชิ เดสเนะ", "ไม่รับถุงนะคะ"], ["konbini", "お箸を一膳お付けします。", "โอะฮะชิ โอะ อิจิเซ็น โอะทสึเคะชิมัส", "จะใส่ตะเกียบให้หนึ่งคู่ค่ะ"], ["konbini", "カードをこちらにお願いします。", "คาโดะ โอะ โคะจิระ นิ โอะเนะไกชิมัส", "กรุณาใช้บัตรที่เครื่องนี้ค่ะ"], ["konbini", "レシートです。ありがとうございました。", "เระชีโตะ เดส อะริกาโต โกะไซมะชิตะ", "นี่ใบเสร็จค่ะ ขอบคุณที่ใช้บริการค่ะ"]]);
romaji.push(...["Kochira no obentou desu ne.", "Kashikomarimashita. Atatamemasu.", "Fukuro nashi desu ne.", "Ohashi o ichizen otsuke shimasu.", "Kaado o kochira ni onegaishimasu.", "Reshiito desu. Arigatou gozaimashita."]);
rows.push(...[["konbini", "これ", "โคะเระ", "สิ่งนี้ (ใกล้ผู้พูด)"], ["konbini", "それ", "โซะเระ", "สิ่งนั้น (ใกล้ผู้ฟัง)"], ["konbini", "あれ", "อะเระ", "สิ่งโน้น (ไกลทั้งผู้พูดและผู้ฟัง)"], ["konbini", "お弁当", "โอะเบ็นโต", "ข้าวกล่อง"], ["konbini", "レシート", "เระชีโตะ", "ใบเสร็จ"], ["konbini", "袋", "ฟุคุโระ", "ถุง"], ["konbini", "レジ袋", "เระจิบุคุโระ", "ถุงใส่สินค้าจากจุดชำระเงิน"], ["konbini", "お箸", "โอะฮะชิ", "ตะเกียบ"], ["konbini", "おにぎり", "โอะนิกิริ", "ข้าวปั้น"], ["konbini", "水", "มิซุ", "น้ำ"], ["konbini", "カード", "คาโดะ", "บัตร"], ["konbini", "それをください", "โซะเระ โอะ คุดะไซ", "ขอสิ่งนั้น"], ["konbini", "あれをください", "อะเระ โอะ คุดะไซ", "ขอสิ่งโน้น"]]);
romaji.push(...["kore", "sore", "are", "obentou", "reshiito", "fukuro", "rejibukuro", "ohashi", "onigiri", "mizu", "kaado", "Sore o kudasai", "Are o kudasai"]);
rows.push(...[["konbini", "温めます", "อะตะตะเมะมัส", "อุ่นให้ / จะอุ่น"], ["konbini", "お支払い", "โอะชิฮะไร", "การชำระเงิน"], ["konbini", "いりません", "อิริมาเซ็น", "ไม่ต้องการ / ไม่จำเป็น"], ["konbini", "いります", "อิริมัส", "ต้องการ / จำเป็น"], ["konbini", "ください", "คุดะไซ", "ขอ… / กรุณา…"], ["konbini", "お願いします", "โอะเนะไกชิมัส", "รบกวนด้วย / ขอความกรุณา"], ["konbini", "かしこまりました", "คะชิโคะมะริมะชิตะ", "รับทราบแล้ว (สุภาพมาก)"], ["konbini", "お付けします", "โอะทสึเคะชิมัส", "จะใส่เพิ่มให้ / จะให้มาด้วย"], ["konbini", "袋はいります", "ฟุคุโระ วะ อิริมัส", "ต้องการถุง"]]);
romaji.push(...["atatamemasu", "oshiharai", "irimasen", "irimasu", "kudasai", "onegaishimasu", "kashikomarimashita", "otsuke shimasu", "Fukuro wa irimasu"]);
rows.push(...[["konbini", "レジ", "เระจิ", "จุดชำระเงิน / แคชเชียร์"], ["konbini", "現金", "เก็นคิน", "เงินสด"], ["konbini", "合計", "โกเค", "ยอดรวม"], ["konbini", "円", "เอ็น", "เยน"], ["konbini", "お釣り", "โอะทสึริ", "เงินทอน"], ["konbini", "クレジットカード", "คุเระจิตโตะ คาโดะ", "บัตรเครดิต"], ["konbini", "電子マネー", "เด็นชิ มะเน", "เงินอิเล็กทรอนิกส์"], ["konbini", "交通系ICカード", "โคทซูเค ไอชี คาโดะ", "บัตร IC สำหรับเดินทาง"], ["konbini", "マイバッグ", "ไม บักกุ", "ถุงที่นำมาเอง"], ["konbini", "有料", "ยูเรียว", "มีค่าใช้จ่าย"], ["konbini", "無料", "มุเรียว", "ฟรี / ไม่มีค่าใช้จ่าย"], ["konbini", "スプーン", "สุปูน", "ช้อน"], ["konbini", "フォーク", "โฟคุ", "ส้อม"], ["konbini", "ストロー", "สุโตะโร", "หลอด"], ["konbini", "冷たい", "ทสึเมะไต", "เย็น (เมื่อสัมผัส / อาหารและเครื่องดื่ม)"], ["konbini", "温かい", "อะตะตะไค", "อุ่น (อาหารและเครื่องดื่ม)"], ["konbini", "飲み物", "โนะมิโมะโนะ", "เครื่องดื่ม"], ["konbini", "コップ", "คปปุ", "แก้ว"], ["konbini", "お茶", "โอะฉะ", "ชา"], ["konbini", "コーヒー", "โคฮี", "กาแฟ"], ["konbini", "パン", "ปัง", "ขนมปัง"], ["konbini", "サンドイッチ", "ซันโดะอิจจิ", "แซนด์วิช"], ["konbini", "ポイント", "พอยน์โตะ", "คะแนนสะสม"], ["konbini", "ポイントカード", "พอยน์โตะ คาโดะ", "บัตรสะสมคะแนน"], ["konbini", "アプリ", "อะปุริ", "แอปพลิเคชัน"], ["konbini", "年齢", "เน็นเร", "อายุ"], ["konbini", "確認", "คะคุนิน", "การตรวจสอบ / ยืนยัน"], ["konbini", "成人", "เซจิน", "ผู้ใหญ่ / ผู้บรรลุนิติภาวะ"], ["konbini", "お持ち帰り", "โอะโมะจิคะเอะริ", "นำกลับ / ซื้อกลับ"], ["konbini", "店内", "เท็นไน", "ภายในร้าน"], ["konbini", "一膳", "อิจิเซ็น", "หนึ่งคู่ (ลักษณนามสำหรับตะเกียบ)"], ["konbini", "一つ", "ฮิโทะทสึ", "หนึ่งชิ้น / หนึ่งอัน"]]);
romaji.push(...["reji", "genkin", "goukei", "en", "otsuri", "kurejitto kaado", "denshi manee", "koutsuukei ai shii kaado", "mai baggu", "yuuryou", "muryou", "supuun", "fooku", "sutoroo", "tsumetai", "atatakai", "nomimono", "koppu", "ocha", "koohii", "pan", "sandoicchi", "pointo", "pointo kaado", "apuri", "nenrei", "kakunin", "seijin", "omochikaeri", "tennai", "ichizen", "hitotsu"]);
rows.push(...[
 ['konbini','この','โคะโนะ','นี้ (ต้องตามด้วยชื่อสิ่งของ)'],
 ['konbini','その','โซะโนะ','นั้น (ต้องตามด้วยชื่อสิ่งของ)'],
 ['konbini','あの','อะโนะ','โน้น (ต้องตามด้วยชื่อสิ่งของ)'],
 ['konbini','を','โอะ','คำช่วยบอกสิ่งที่เราขอหรือกระทำต่อ'],
 ['konbini','このお弁当','โคะโนะ โอะเบ็นโต','ข้าวกล่องนี้'],
 ['konbini','そのお弁当','โซะโนะ โอะเบ็นโต','ข้าวกล่องนั้น'],
 ['konbini','あのお弁当','อะโนะ โอะเบ็นโต','ข้าวกล่องโน้น'],
 ['konbini','そのお弁当をください','โซะโนะ โอะเบ็นโต โอะ คุดะไซ','ขอข้าวกล่องนั้น'],
 ['konbini','あのお弁当をください','อะโนะ โอะเบ็นโต โอะ คุดะไซ','ขอข้าวกล่องโน้น']
]);
romaji.push('kono','sono','ano','o','Kono obentou','Sono obentou','Ano obentou','Sono obentou o kudasai','Ano obentou o kudasai');
rows.push(['konbini','お弁当をください','โอะเบ็นโต โอะ คุดะไซ','ขอข้าวกล่อง']);
romaji.push('Obentou o kudasai');
rows.push(['konbini','お弁当は温めますか','โอะเบ็นโต วะ อะตะตะเมะมัสกะ','ส่วนข้าวกล่อง ให้อุ่นไหม?']);
romaji.push('Obentou wa atatamemasu ka');
rows.push(['konbini','いいえ、大丈夫です','อีเอะ ไดโจบุ เดส','ไม่เป็นไร ไม่ต้องก็ได้ (ตอบปฏิเสธข้อเสนอ)'],['konbini','いいえ、結構です','อีเอะ เค็กโค เดส','ไม่รับครับ/ค่ะ ขอบคุณ (ตอบปฏิเสธข้อเสนอ)']);
romaji.push('Iie, daijoubu desu','Iie, kekkou desu');
rows.push(['konbini','袋はいりますか','ฟุคุโระ วะ อิริมัสกะ','ต้องการถุงไหม?']);
romaji.push('Fukuro wa irimasu ka');
rows.push(...[["konbini", "温めなくて大丈夫です", "อะตะตะเมะนะคุเตะ ไดโจบุ เดส", "ไม่ต้องอุ่นก็ได้ครับ/ค่ะ"], ["konbini", "すみません、やっぱり温めてください", "สุมิมาเซ็น ยัปปะริ อะตะตะเมะเตะ คุดะไซ", "ขอโทษครับ/ค่ะ ขอเปลี่ยนเป็นอุ่นให้ด้วย"], ["konbini", "こちらは温めて、こちらは温めないでください", "โคะจิระ วะ อะตะตะเมะเตะ โคะจิระ วะ อะตะตะเมะไนเดะ คุดะไซ", "อันนี้อุ่นให้ ส่วนอันนี้ไม่ต้องอุ่น"], ["konbini", "これだけ温めてください", "โคะเระ ดะเคะ อะตะตะเมะเตะ คุดะไซ", "อุ่นเฉพาะอันนี้ให้ด้วย"], ["konbini", "これだけ温めないでください", "โคะเระ ดะเคะ อะตะตะเมะไนเดะ คุดะไซ", "เฉพาะอันนี้ไม่ต้องอุ่น"], ["konbini", "他の二つは温めてください", "โฮะคะ โนะ ฟุตะทสึ วะ อะตะตะเมะเตะ คุดะไซ", "อีกสองอันอุ่นให้ด้วย"], ["konbini", "温めてください", "อะตะตะเมะเตะ คุดะไซ", "กรุณาอุ่นให้ด้วย"], ["konbini", "温めないでください", "อะตะตะเมะไนเดะ คุดะไซ", "กรุณาอย่าอุ่น"], ["konbini", "だけ", "ดะเคะ", "เท่านั้น / เฉพาะ"], ["konbini", "やっぱり", "ยัปปะริ", "เมื่อคิดอีกที / ใช้บอกว่าเปลี่ยนใจในบริบทนี้"], ["konbini", "こちら", "โคะจิระ", "ทางนี้ / สิ่งนี้ (สุภาพ ในบริบทชี้สิ่งของ)"], ["konbini", "二つ", "ฟุตะทสึ", "สองชิ้น / สองอัน"], ["konbini", "三つ", "มิตสึ", "สามชิ้น / สามอัน"]]);
romaji.push(...["Atatamenakute daijoubu desu", "Sumimasen, yappari atatamete kudasai", "Kochira wa atatamete, kochira wa atatamenaide kudasai", "Kore dake atatamete kudasai", "Kore dake atatamenaide kudasai", "Hoka no futatsu wa atatamete kudasai", "Atatamete kudasai", "Atatamenaide kudasai", "dake", "yappari", "kochira", "futatsu", "mittsu"]);
rows.push(...[["konbini", "他の", "โฮะคะ โนะ", "อื่น / ที่เหลือ (ต้องมีคำตามหลังในรูปแบบนี้)"], ["konbini", "他の二つ", "โฮะคะ โนะ ฟุตะทสึ", "อีกสองอัน / สองอันที่เหลือ"], ["konbini", "他のお弁当", "โฮะคะ โนะ โอะเบ็นโต", "ข้าวกล่องอื่น ๆ"], ["konbini", "他の飲み物", "โฮะคะ โนะ โนะมิโมะโนะ", "เครื่องดื่มอื่น ๆ"]]);
romaji.push(...["hoka no", "Hoka no futatsu", "Hoka no obentou", "Hoka no nomimono"]);
rows.push(['konbini','こちらだけ温めてください','โคะจิระ ดะเคะ อะตะตะเมะเตะ คุดะไซ','อุ่นเฉพาะอันนี้ให้ด้วย (ใช้คำชี้สุภาพ)']);
romaji.push('Kochira dake atatamete kudasai');
rows.push(...[["konbini","百円","เฮียะคุ เอ็น","100 เยน"],["konbini","二百円","นิเฮียะคุ เอ็น","200 เยน"],["konbini","三百円","ซัมเบียะคุ เอ็น","300 เยน"],["konbini","四百円","ยนเฮียะคุ เอ็น","400 เยน"],["konbini","五百円","โกะเฮียะคุ เอ็น","500 เยน"],["konbini","六百円","รปเปียะคุ เอ็น","600 เยน"],["konbini","七百円","นะนะเฮียะคุ เอ็น","700 เยน"],["konbini","八百円","ฮัปเปียะคุ เอ็น","800 เยน"],["konbini","九百円","คิวเฮียะคุ เอ็น","900 เยน"],["konbini","千円","เซ็น เอ็น","1,000 เยน"],["konbini","三百五十円","ซัมเบียะคุ โกะจู เอ็น","350 เยน"],["konbini","五百八十円","โกะเฮียะคุ ฮะจิจู เอ็น","580 เยน"],["konbini","千二百円","เซ็น นิเฮียะคุ เอ็น","1,200 เยน"],["konbini","三千円","ซันเซ็น เอ็น","3,000 เยน"],["konbini","八千円","ฮัสเซ็น เอ็น","8,000 เยน"],["konbini","合計で五百八十円です","โกเค เดะ โกะเฮียะคุ ฮะจิจู เอ็น เดส","รวมทั้งหมด 580 เยน"],["konbini","現金でお願いします","เก็นคิน เดะ โอะเนะไกชิมัส","ขอจ่ายด้วยเงินสด"],["konbini","ポイントカードはお持ちですか","พอยน์โตะ คาโดะ วะ โอะโมะจิ เดสกะ","มีบัตรสะสมคะแนนไหม"],["konbini","持っていません","มตเตะ อิมะเซ็น","ไม่มี / ไม่ได้พกมา"],["konbini","お釣りは四百二十円です","โอะทสึริ วะ ยนเฮียะคุ นิจู เอ็น เดส","เงินทอน 420 เยน"],["konbini","レシートをお願いします","เระชีโตะ โอะ โอะเนะไกชิมัส","ขอใบเสร็จด้วย"]]);
romaji.push(...["hyaku en","nihyaku en","sanbyaku en","yonhyaku en","gohyaku en","roppyaku en","nanahyaku en","happyaku en","kyuuhyaku en","sen en","sanbyaku gojuu en","gohyaku hachijuu en","sen nihyaku en","sanzen en","hassen en","Goukei de gohyaku hachijuu en desu","Genkin de onegaishimasu","Pointo kaado wa omochi desu ka","Motte imasen","Otsuri wa yonhyaku nijuu en desu","Reshiito o onegaishimasu"]);
const restaurantStart=rows.length;
rows.push(...restaurantRows.map(r=>['food',r[1],r[3],r[4]]));
romaji.push(...restaurantRows.map(r=>r[2]));
const cafeStart=rows.length;
rows.push(...cafeRows.map(r=>['food',r[1],r[3],r[4]]));
romaji.push(...cafeRows.map(r=>r[2]));
const countingStart=rows.length;
rows.push(...countingRows.map(r=>['food',r[0],r[2],r[3]]));
romaji.push(...countingRows.map(r=>r[1]));
const cafeExtraStart=rows.length;
rows.push(...cafeExtraRows.map(r=>['food',r[1],r[3],r[4]]));
romaji.push(...cafeExtraRows.map(r=>r[2]));
const ingredientStart=rows.length;
rows.push(...ingredientRows.map(r=>['food',r[1],r[3],r[4]]));
romaji.push(...ingredientRows.map(r=>r[2]));
const konbiniFoodStart=rows.length;
rows.push(...konbiniFoodRows.map(r=>['konbini',r[0],r[2],r[3]]));
romaji.push(...konbiniFoodRows.map(r=>r[1]));
const phrases=rows.map((r,id)=>({id,category:r[0],jp:r[1],reading:r[2],meaning:r[3],romaji:romaji[id]}));
const $=s=>document.querySelector(s);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{notify('เครื่องนี้ไม่สามารถบันทึกข้อมูลได้ แต่ยังฝึกต่อได้')}}
const stored=read('tabi-saved',[]);let saved=new Set(Array.isArray(stored)?stored.filter(id=>phrases.some(p=>p.id===id)):[]),mode='learn',category='all',quiz=null,utterance=null,timer;
function notify(message){$('#status').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('#status').textContent='',4500)}
function label(cat){return categories.find(c=>c[0]===cat)[2]}
function render(){
 $('#saved-count').textContent=saved.size;$('#list-title').textContent=mode==='saved'?'ประโยคที่เก็บไว้ใช้ระหว่างเที่ยว':'วันนี้อยากฝึกเรื่องอะไร?';
 const query=$('#search').value.trim().toLowerCase();const filtered=phrases.filter(p=>(mode!=='saved'||saved.has(p.id))&&(category==='all'||category===p.category)&&[p.jp,p.reading,p.meaning,p.romaji].some(v=>v.toLowerCase().includes(query)));
 $('#result-count').textContent=`${filtered.length} ประโยค • แตะฟัง แล้วลองพูดตาม`;
 $('#cards').innerHTML=filtered.length?filtered.map(p=>`<article class="card"><div class="card-top"><span class="badge">${label(p.category)}</span><button class="save" data-save="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="${saved.has(p.id)?'ลบ':'บันทึก'}ประโยคโปรด: ${p.meaning}">${saved.has(p.id)?'♥':'♡'}</button></div><h3 class="jp" lang="ja">${p.jp}</h3><p class="romaji" lang="en" style="color:#737b70;font-size:13px;margin:0 0 8px;overflow-wrap:anywhere">${p.romaji}</p><p class="reading">${p.reading}</p><p class="meaning">${p.meaning}</p><button class="listen" data-listen="${p.id}" aria-label="ฟังเสียง: ${p.meaning}">◖)) <span>ฟังเสียงญี่ปุ่น</span></button></article>`).join(''):'<p class="empty">ยังไม่มีประโยคที่ตรงกับเงื่อนไข ลองเปลี่ยนหมวดหรือค้นหาใหม่ได้เลย</p>';
}
function setMode(next){if(next!=='game')stopClerkAudio();mode=next;document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});$('#learn-panel').hidden=mode!=='learn'&&mode!=='saved';$('#quiz-panel').hidden=mode!=='quiz';$('#adventure-panel').hidden=mode!=='game';$('#lessons-panel').hidden=mode!=='lessons';$('#shopping-panel').hidden=mode!=='shopping';if(mode==='learn'||mode==='saved')render();else if(mode==='quiz')bestScore()}
$('#categories').innerHTML=categories.map(([id,icon,name])=>`<button data-category="${id}" class="${id==='all'?'active':''}" aria-pressed="${id==='all'}">${icon} ${name}</button>`).join('');
$('#quiz-category').innerHTML=categories.map(([id,icon,name])=>`<option value="${id}">${icon} ${name}</option>`).join('');
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$('#categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render()});
$('#search').addEventListener('input',render);
$('#cards').addEventListener('click',e=>{const save=e.target.closest('[data-save]'),listen=e.target.closest('[data-listen]');if(save){const id=Number(save.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);write('tabi-saved',[...saved]);render();const restored=document.querySelector(`[data-save="${id}"]`);if(restored)restored.focus();else $('#list-title').scrollIntoView({block:'nearest'})}if(listen)speak(phrases[Number(listen.dataset.listen)].jp)});
let currentAudio=null,playbackSpeed=1;
function togglePlaybackSpeed(){
 playbackSpeed=playbackSpeed===1?0.8:1;
 const slow=playbackSpeed!==1;
 $('#slow-toggle').setAttribute('aria-pressed',String(slow));
 $('#slow-toggle').textContent=slow?'ใช้ความเร็วปกติ':'ฟังช้า';
 $('#speed-label').textContent=slow?'ความเร็วเสียง: ช้า (0.8×)':'ความเร็วเสียง: ปกติ';
 if(currentAudio)currentAudio.playbackRate=playbackSpeed;
}
$('#slow-toggle').addEventListener('click',togglePlaybackSpeed);
function speak(text,clerk=false){
 animateClerk(false);
 const phrase=phrases.find(p=>p.jp===text);if(!phrase)return;
 if(currentAudio){currentAudio.onplaying=null;currentAudio.onerror=null;currentAudio.pause()}
 const panel=$('#audio-panel'),player=$('#audio-player');
 panel.hidden=false;$('#audio-title').textContent=phrase.jp+' • '+phrase.romaji+' • '+phrase.reading;
 player.src='audio/phrase-'+phrase.id+'.mp3'+([37,49,67,91,118,122,123,124,125,126,127,128,129,139].includes(phrase.id)?'?v=4':'');player.playbackRate=playbackSpeed;player.volume=1;player.muted=false;currentAudio=player;
 notify('กำลังโหลดเสียงญี่ปุ่น…');
 player.onplaying=()=>{animateClerk(clerk);notify('กำลังเล่นเสียง • หากไม่ได้ยิน ให้เพิ่มเสียงและตรวจสอบ Bluetooth')};
 player.onpause=()=>animateClerk(false);player.onended=()=>animateClerk(false);
 player.onerror=()=>{animateClerk(false);notify('โหลดเสียงไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วแตะฟังอีกครั้ง')};
 player.play().catch(()=>notify('แตะปุ่ม ▶ ในตัวเล่นเสียงด้านบนเพื่อเริ่มฟัง'));
}
$('#hero-start').addEventListener('click',()=>{setMode('lessons');$('.tabs').scrollIntoView({behavior:'smooth',block:'start'})});
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function bestScore(){const best=read('tabi-best',{});const value=best&&typeof best==='object'?best[$('#quiz-category').value]:null;$('#best-score').textContent=typeof value==='number'?`คะแนนดีที่สุดหมวดนี้: ${value}/10`:'ลองทำครั้งแรก แล้วเก็บสถิติของคุณ'}
$('#quiz-category').addEventListener('change',bestScore);
function startQuiz(){const cat=$('#quiz-category').value;const pool=phrases.filter(p=>cat==='all'||p.category===cat);let questions=[];while(questions.length<10)questions.push(...shuffle(pool));quiz={questions:questions.slice(0,10),index:0,score:0,answered:false,category:cat};$('.quiz-intro').hidden=true;$('#quiz-game').hidden=false;renderQuestion()}
$('#quiz-start').addEventListener('click',startQuiz);
function renderQuestion(){const q=quiz.questions[quiz.index];const options=shuffle([q,...shuffle(phrases.filter(p=>p.meaning!==q.meaning)).slice(0,3)]);quiz.answered=false;$('#quiz-game').innerHTML=`<div class="quiz-box"><div class="quiz-meta"><span>ข้อ ${quiz.index+1} / 10</span><span>ถูก ${quiz.score} ข้อ</span></div><div class="progress"><span style="width:${quiz.index*10}%"></span></div><p>ประโยคนี้แปลว่าอะไร?</p><h3 class="jp" lang="ja">${q.jp}</h3><button class="listen" id="quiz-listen">◖)) ฟังเสียงคำถาม</button><div class="answers">${options.map(p=>`<button class="answer" data-answer="${p.id}">${p.meaning}</button>`).join('')}</div><div class="feedback" role="status" aria-live="polite"></div><button class="primary" id="quiz-next" hidden>${quiz.index===9?'ดูผลคะแนน':'ข้อถัดไป'} →</button></div>`;$('#quiz-listen').addEventListener('click',()=>speak(q.jp));document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>answer(Number(b.dataset.answer))));$('#quiz-next').addEventListener('click',()=>{quiz.index++;quiz.index===10?finishQuiz():renderQuestion()})}
function answer(id){if(quiz.answered)return;quiz.answered=true;const q=quiz.questions[quiz.index],correct=id===q.id;if(correct)quiz.score++;document.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;const bid=Number(b.dataset.answer);if(bid===q.id)b.classList.add('correct');else if(bid===id)b.classList.add('wrong')});$('.feedback').textContent=`${correct?'✓ ถูกต้อง!':'ลองจำประโยคนี้ไว้นะ'} ${q.meaning} • ${q.romaji} • ${q.reading}`;$('#quiz-next').hidden=false;$('#quiz-next').focus()}
function finishQuiz(){const value=read('tabi-best',{}),best=value&&typeof value==='object'&&!Array.isArray(value)?value:{};best[quiz.category]=Math.max(Number(best[quiz.category])||0,quiz.score);write('tabi-best',best);$('#quiz-game').innerHTML=`<div class="quiz-box" style="text-align:center"><div class="eyebrow">PRACTICE MAKES PROGRESS</div><h2>ฝึกครบแล้ว เก่งขึ้นอีกนิด!</h2><div class="result-score">${quiz.score}<small style="font-size:25px"> / 10</small></div><p>${quiz.score>=8?'พร้อมเที่ยวแล้ว! ลองฝึกหมวดอื่นต่อเลย':'ลองฟังและพูดตาม แล้วกลับมาทดสอบอีกครั้งได้เสมอ'}</p><p>คะแนนดีที่สุดหมวด${label(quiz.category)}: ${best[quiz.category]}/10</p><button class="primary" id="quiz-again">ฝึกอีกครั้ง ↗</button> <button class="answer" id="quiz-back">เลือกหมวดใหม่</button></div>`;$('#quiz-again').addEventListener('click',startQuiz);$('#quiz-back').addEventListener('click',()=>{$('.quiz-intro').hidden=false;$('#quiz-game').hidden=true;bestScore()})}
render();bestScore();
initLessons();initAdventure();initShopping();setMode('lessons');

