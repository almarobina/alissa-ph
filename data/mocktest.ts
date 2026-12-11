export type SeksyonId = "moji" | "kaiwa" | "chokai" | "dokkai";

export const SEKSYON: { id: SeksyonId; title: string; jp: string }[] = [
  { id: "moji", title: "Moji at Bokabularyo", jp: "文字と語彙" },
  { id: "kaiwa", title: "Usapan at Pahayag", jp: "会話と表現" },
  { id: "chokai", title: "Pakikinig", jp: "聴解" },
  { id: "dokkai", title: "Pagbasa", jp: "読解" },
];

export type TestTanong = {
  id: string;
  sec: SeksyonId;
  /** Tagubilin o tanong sa Tagalog. */
  prompt: string;
  /** Tekstong babasahin: karatula, memo, menu (Pagbasa at Moji). */
  text?: string;
  /** Babasahin nang malakas ng app (Pakikinig). Ipinapakita lang pagkatapos ng test. */
  audio?: string;
  choices: string[];
  /** Index ng tamang sagot sa `choices`. */
  answer: number;
  explain: string;
};

export const TANONG: TestTanong[] = [
  // ───────────── Moji at Bokabularyo ─────────────
  { id: "m1", sec: "moji", prompt: "Ano ang ibig sabihin ng 「でぐち」?", choices: ["labasan (exit)", "pasukan", "hagdan", "elevator"], answer: 0, explain: "でぐち (出口) = labasan. Ang pasukan ay いりぐち (入口)." },
  { id: "m2", sec: "moji", prompt: "Paano binabasa ang 「出口」?", choices: ["でぐち", "いりぐち", "ひじょうぐち", "でんぐち"], answer: 0, explain: "出 = labas (で), 口 = bibig/bukana (くち → ぐち)." },
  { id: "m3", sec: "moji", prompt: "Ano ang ibig sabihin ng 「やすみ」?", choices: ["pahinga; day off", "trabaho", "overtime", "sahod"], answer: 0, explain: "やすみ (休み) = pahinga o day off." },
  { id: "m4", sec: "moji", prompt: "Paano binabasa ang 「コンビニ」?", choices: ["konbini", "kanbini", "konbiru", "kobini"], answer: 0, explain: "コ (ko) ン (n) ビ (bi) ニ (ni) = konbini, convenience store." },
  { id: "m5", sec: "moji", prompt: "Ano ang ibig sabihin ng 「安い」(やすい)?", choices: ["mura", "mahal", "mabigat", "malayo"], answer: 0, explain: "安い = mura. Ang kabaligtaran ay 高い (たかい) = mahal." },
  { id: "m6", sec: "moji", prompt: "Paano binabasa ang 「病院」(ospital)?", choices: ["びょういん", "びよういん", "ぴょういん", "びょうき"], answer: 0, explain: "びょういん = ospital. Ingat: びよういん = beauty salon, at びょうき = sakit." },
  { id: "m7", sec: "moji", prompt: "Nakita mo ang karatulang ito. Ano ang ibig sabihin?", text: "禁煙", choices: ["Bawal manigarilyo", "Bawal pumasok", "Pahingahan", "Lugar ng paninigarilyo"], answer: 0, explain: "禁煙 (きんえん) = bawal manigarilyo. Ang lugar ng paninigarilyo ay 喫煙所 (きつえんじょ)." },
  { id: "m8", sec: "moji", prompt: "Nakita mo ang karatulang ito sa itaas ng isang pinto. Ano ito?", text: "非常口", choices: ["Emergency exit", "Pasukan ng staff", "Banyo", "Elevator"], answer: 0, explain: "非常口 (ひじょうぐち) = emergency exit. Mahalagang tandaan para sa kaligtasan." },
  { id: "m9", sec: "moji", prompt: "Piliin ang tamang salita para sa patlang.", text: "さむいですから、＿＿を きます。", choices: ["コート", "みず", "かさ", "くつ"], answer: 0, explain: "\"Malamig, kaya magsusuot ako ng coat.\" Ang きます (着ます) ay pagsusuot ng damit sa katawan." },
  { id: "m10", sec: "moji", prompt: "Ano ang 「月曜日」?", choices: ["Lunes", "Linggo", "Biyernes", "Martes"], answer: 0, explain: "月曜日 (げつようび) = Lunes. 日曜日 = Linggo, 金曜日 = Biyernes, 火曜日 = Martes." },

  // ───────────── Usapan at Pahayag ─────────────
  { id: "k1", sec: "kaiwa", prompt: "Papasok ka sa kuwarto ng amo mo. Ano ang sasabihin mo?", choices: ["しつれいします。", "いただきます。", "おやすみなさい。", "いってきます。"], answer: 0, explain: "しつれいします = paumanhin sa abala; sinasabi sa pagpasok sa kuwarto o opisina." },
  { id: "k2", sec: "kaiwa", prompt: "Aalis ka ng bahay papuntang trabaho. Ano ang sasabihin mo sa kasama mo sa bahay?", choices: ["いってきます。", "ただいま。", "おかえりなさい。", "いただきます。"], answer: 0, explain: "いってきます = aalis na ako (at babalik). Sasagot ang kasama: いってらっしゃい." },
  { id: "k3", sec: "kaiwa", prompt: "Kauuwi mo lang sa bahay. Ano ang sasabihin mo?", choices: ["ただいま。", "いってきます。", "いらっしゃいませ。", "はじめまして。"], answer: 0, explain: "ただいま = nandito na ako. Sasagot ang kasama: おかえりなさい." },
  { id: "k4", sec: "kaiwa", prompt: "Na-late ka sa trabaho. Ano ang sasabihin mo sa amo?", choices: ["おくれて すみません。", "おつかれさまです。", "おめでとうございます。", "いらっしゃいませ。"], answer: 0, explain: "おくれて すみません = pasensya na po at na-late ako." },
  { id: "k5", sec: "kaiwa", prompt: "Sinabi ng katrabaho mo: 「おさきに しつれいします」 (mauuna na po ako). Ano ang isasagot mo?", choices: ["おつかれさまでした。", "いってらっしゃい。", "いただきます。", "はじめまして。"], answer: 0, explain: "おつかれさまでした ang karaniwang sagot sa katrabahong umuuwi na." },
  { id: "k6", sec: "kaiwa", prompt: "Hindi mo naintindihan ang sinabi ng amo. Ano ang sasabihin mo?", choices: ["すみません、もう いちど おねがいします。", "はい、わかりました。", "どういたしまして。", "いってきます。"], answer: 0, explain: "もう いちど おねがいします = pakiulit po. Mas mabuting magtanong kaysa magkamali." },
  { id: "k7", sec: "kaiwa", prompt: "Piliin ang tamang sagot ni B.", text: "A：コーヒーと こうちゃと どちらが いいですか。\nB：＿＿", choices: ["コーヒーが いいです。", "はい、そうです。", "コーヒーを のみました。", "いいえ、ちがいます。"], answer: 0, explain: "Tanong kung alin ang gusto (kape o tsaa), kaya sumagot ng isa: コーヒーが いいです." },
  { id: "k8", sec: "kaiwa", prompt: "Ano ang ibig sabihin ni A?", text: "A：あした いっしょに ひるごはんを たべませんか。", choices: ["Inaaya ka niyang kumain ng tanghalian bukas.", "Tinatanong niya kung hindi ka kumain.", "Sinasabi niyang bawal kumain bukas.", "Sinasabi niyang kumain na siya."], answer: 0, explain: "Ang 〜ませんか ay magalang na paanyaya: \"Gusto mo bang … (kasama ko)?\"" },
  { id: "k9", sec: "kaiwa", prompt: "Sinabi sa iyo: 「ありがとうございます」. Ano ang magalang na sagot?", choices: ["どういたしまして。", "ごめんなさい。", "いただきます。", "ただいま。"], answer: 0, explain: "どういたしまして = walang anuman." },
  { id: "k10", sec: "kaiwa", prompt: "May lagnat ka at gusto mong lumiban. Ano ang sasabihin mo sa amo sa telepono?", choices: ["すみません、ねつが あるので、きょう やすんでも いいですか。", "ねつが ありますから、しごとに いきたいです。", "やすみは いつですか。", "げんきです。ありがとうございます。"], answer: 0, explain: "Sabihin ang dahilan (ねつが あるので = dahil may lagnat ako) at humingi ng pahintulot (やすんでも いいですか)." },

  // ───────────── Pakikinig ─────────────
  { id: "c1", sec: "chokai", prompt: "Ano ang hinahanap ng tao?", audio: "すみません、トイレは どこですか。", choices: ["CR", "istasyon", "bangko", "tren"], answer: 0, explain: "「トイレは どこですか」 = Saan ang CR?" },
  { id: "c2", sec: "chokai", prompt: "Magkano ang isang mansanas?", audio: "この りんごは ひとつ ひゃくえんです。", choices: ["100 yen", "1,000 yen", "10 yen", "200 yen"], answer: 0, explain: "ひゃくえん = 100 yen. ひとつ = isa." },
  { id: "c3", sec: "chokai", prompt: "Anong oras ka dapat pumasok bukas?", audio: "あしたは くじに かいしゃに きて ください。", choices: ["9:00", "7:00", "4:00", "10:00"], answer: 0, explain: "くじ = alas-9. Ingat: ang 9 ay くじ (hindi きゅうじ) kapag oras." },
  { id: "c4", sec: "chokai", prompt: "Ano ang dapat mong dalhin?", audio: "きょうは あめですから、かさを もって いって ください。", choices: ["payong", "jacket", "tubig", "pera"], answer: 0, explain: "あめ = ulan; かさ = payong; もって いって = dalhin mo." },
  { id: "c5", sec: "chokai", prompt: "Nasaan si Yamada-san ngayon?", audio: "やまださんは いま かいぎしつに います。", choices: ["sa meeting room", "sa bahay", "sa kusina", "sa istasyon"], answer: 0, explain: "かいぎしつ = meeting room (かいぎ = meeting, しつ = kuwarto)." },
  { id: "c6", sec: "chokai", prompt: "Saang platform aalis ang tren?", audio: "でんしゃは さんばんせんから でます。", choices: ["3", "1", "8", "4"], answer: 0, explain: "さんばんせん = platform 3. でます = aalis." },
  { id: "c7", sec: "chokai", prompt: "Hanggang anong oras ang trabaho?", audio: "しごとは ごご ろくじまでです。", choices: ["6:00 ng gabi", "6:00 ng umaga", "4:00 ng hapon", "7:00 ng gabi"], answer: 0, explain: "ごご = hapon o gabi (PM); ろくじ = alas-6; まで = hanggang." },
  { id: "c8", sec: "chokai", prompt: "Ano ang itinatanong ng tao?", audio: "すみません、この でんしゃは しんじゅくに いきますか。", choices: ["Kung papuntang Shinjuku ang tren", "Kung magkano ang tiket", "Kung anong oras ang tren", "Kung nasaan ang istasyon"], answer: 0, explain: "「しんじゅくに いきますか」 = Pupunta ba (ang tren) sa Shinjuku?" },
  { id: "c9", sec: "chokai", prompt: "Ano ang isusulat mo?", audio: "ここに なまえと じゅうしょを かいて ください。", choices: ["pangalan at address", "pangalan at telepono", "address lang", "petsa ng kapanganakan"], answer: 0, explain: "なまえ = pangalan; じゅうしょ = address; かいて ください = pakisulat." },
  { id: "c10", sec: "chokai", prompt: "Kailan iinumin ang gamot?", audio: "くすりは しょくじの あとで のんで ください。", choices: ["pagkatapos kumain", "bago kumain", "bago matulog", "sa umaga lang"], answer: 0, explain: "しょくじの あとで = pagkatapos kumain. Ang \"bago kumain\" ay しょくじの まえに." },

  // ───────────── Pagbasa ─────────────
  { id: "d1", sec: "dokkai", prompt: "Nakita mo ito sa pinto ng isang tindahan. Ano ang ibig sabihin?", text: "きょうは おやすみです。", choices: ["Sarado ang tindahan ngayon.", "Bukas ang tindahan buong araw.", "May sale ngayon.", "Bawal pumasok ang bata."], answer: 0, explain: "おやすみ = day off o sarado. Sarado ang tindahan ngayong araw." },
  { id: "d2", sec: "dokkai", prompt: "Basahin ang memo. Saan ang meeting?", text: "マリアさん\nあしたの かいぎは ２じからです。\n３かいの かいぎしつに きて ください。\nたなか", choices: ["sa meeting room sa 3rd floor", "sa meeting room sa 2nd floor", "sa opisina ni Tanaka", "sa labas ng kumpanya"], answer: 0, explain: "３かい = 3rd floor; かいぎしつ = meeting room." },
  { id: "d3", sec: "dokkai", prompt: "Basahin ang memo. Anong oras magsisimula ang meeting?", text: "マリアさん\nあしたの かいぎは ２じからです。\n３かいの かいぎしつに きて ください。\nたなか", choices: ["2:00", "3:00", "12:00", "9:00"], answer: 0, explain: "２じから = mula alas-2. Ang 3 ay ang palapag, hindi ang oras." },
  { id: "d4", sec: "dokkai", prompt: "Iskedyul ng basura sa apartment. Kailan itatapon ang bote at lata?", text: "もえる ゴミ：げつようび・もくようび\nびん・かん：すいようび\nプラスチック：きんようび", choices: ["Miyerkules", "Lunes", "Huwebes", "Biyernes"], answer: 0, explain: "びん = bote, かん = lata → すいようび (Miyerkules)." },
  { id: "d5", sec: "dokkai", prompt: "Iskedyul ng basura. Kailan itatapon ang nasusunog na basura (もえる ゴミ)?", text: "もえる ゴミ：げつようび・もくようび\nびん・かん：すいようび\nプラスチック：きんようび", choices: ["Lunes at Huwebes", "Miyerkules lang", "Biyernes", "Martes at Sabado"], answer: 0, explain: "もえる ゴミ = nasusunog na basura → げつようび (Lunes) at もくようび (Huwebes)." },
  { id: "d6", sec: "dokkai", prompt: "Mensahe ni Maria sa amo. Bakit siya liliban?", text: "すみません。\nきょうは ねつが あるので、しごとを やすみます。\nマリア", choices: ["May lagnat siya.", "Pagod siya.", "May lakad siya.", "Masakit ang ulo niya."], answer: 0, explain: "ねつが あるので = dahil may lagnat." },
  { id: "d7", sec: "dokkai", prompt: "Menu ng kainan. Magkano ang ramen?", text: "カレー　　８００えん\nラーメン　７５０えん\nおにぎり　１５０えん", choices: ["750 yen", "800 yen", "150 yen", "570 yen"], answer: 0, explain: "ラーメン ７５０えん = 750 yen." },
  { id: "d8", sec: "dokkai", prompt: "May 1,000 yen ka. Bumili ka ng カレー at おにぎり. Magkano ang sukli mo?", text: "カレー　　８００えん\nラーメン　７５０えん\nおにぎり　１５０えん", choices: ["50 yen", "150 yen", "200 yen", "250 yen"], answer: 0, explain: "800 + 150 = 950 yen. 1,000 − 950 = 50 yen." },
  { id: "d9", sec: "dokkai", prompt: "Nakita mo ito sa pasukan ng bahay. Ano ang dapat mong gawin?", text: "ここで くつを ぬいで ください。", choices: ["Hubarin ang sapatos dito.", "Isuot ang sapatos dito.", "Maghintay dito.", "Umupo dito."], answer: 0, explain: "くつ = sapatos; ぬいで ください = pakihubad." },
  { id: "d10", sec: "dokkai", prompt: "Shift ni Maria ngayong linggo. Aling araw ang WALA sa schedule niya?", text: "シフト（マリア）\n月・火・木　９：００〜１８：００", choices: ["Miyerkules", "Lunes", "Martes", "Huwebes"], answer: 0, explain: "月 = Lunes, 火 = Martes, 木 = Huwebes. Wala ang 水 (Miyerkules)." },
];

/** Ilang tanong bawat bahagi sa isang test. */
export const PER_SEKSYON = 5;
