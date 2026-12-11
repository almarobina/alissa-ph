export const SCRIPTS = ["hiragana", "katakana"] as const;
export type Script = (typeof SCRIPTS)[number];

/** [kana, romaji, halimbawang salita, romaji ng salita, kahulugan sa Tagalog] */
export type Cell = [string, string, string, string, string] | null;

export type SectionId = "basic" | "dakuten" | "combo";

export type Kana = { k: string; r: string; w: string; wr: string; m: string; row: number; sec: SectionId };

// 5 kolum bawat hanay (a i u e o). Ang null ay bakanteng puwesto sa chart.
const H_BASIC: Cell[] = [
  ["あ", "a", "あめ", "ame", "ulan"], ["い", "i", "いぬ", "inu", "aso"], ["う", "u", "うみ", "umi", "dagat"], ["え", "e", "えき", "eki", "istasyon"], ["お", "o", "おちゃ", "ocha", "tsaa"],
  ["か", "ka", "かさ", "kasa", "payong"], ["き", "ki", "き", "ki", "puno (kahoy)"], ["く", "ku", "くるま", "kuruma", "kotse"], ["け", "ke", "けいたい", "keitai", "cellphone"], ["こ", "ko", "こども", "kodomo", "bata"],
  ["さ", "sa", "さかな", "sakana", "isda"], ["し", "shi", "しお", "shio", "asin"], ["す", "su", "すし", "sushi", "sushi"], ["せ", "se", "せんせい", "sensei", "guro"], ["そ", "so", "そら", "sora", "langit"],
  ["た", "ta", "たまご", "tamago", "itlog"], ["ち", "chi", "ちず", "chizu", "mapa"], ["つ", "tsu", "つき", "tsuki", "buwan"], ["て", "te", "て", "te", "kamay"], ["と", "to", "とり", "tori", "ibon"],
  ["な", "na", "なつ", "natsu", "tag-init"], ["に", "ni", "にく", "niku", "karne"], ["ぬ", "nu", "ぬの", "nuno", "tela"], ["ね", "ne", "ねこ", "neko", "pusa"], ["の", "no", "のみもの", "nomimono", "inumin"],
  ["は", "ha", "はな", "hana", "bulaklak"], ["ひ", "hi", "ひ", "hi", "apoy"], ["ふ", "fu", "ふね", "fune", "barko"], ["へ", "he", "へや", "heya", "kuwarto"], ["ほ", "ho", "ほん", "hon", "libro"],
  ["ま", "ma", "まど", "mado", "bintana"], ["み", "mi", "みず", "mizu", "tubig"], ["む", "mu", "むし", "mushi", "insekto"], ["め", "me", "め", "me", "mata"], ["も", "mo", "もも", "momo", "peach"],
  ["や", "ya", "やま", "yama", "bundok"], null, ["ゆ", "yu", "ゆき", "yuki", "niyebe"], null, ["よ", "yo", "よる", "yoru", "gabi"],
  ["ら", "ra", "らいねん", "rainen", "susunod na taon"], ["り", "ri", "りんご", "ringo", "mansanas"], ["る", "ru", "るす", "rusu", "wala sa bahay"], ["れ", "re", "れいぞうこ", "reizouko", "ref"], ["ろ", "ro", "ろうそく", "rousoku", "kandila"],
  ["わ", "wa", "わたし", "watashi", "ako"], null, null, null, ["を", "wo", "ほんを よむ", "hon o yomu", "magbasa ng libro (binibigkas na \"o\")"],
  ["ん", "n", "みかん", "mikan", "dalandan"], null, null, null, null,
];

const K_BASIC: Cell[] = [
  ["ア", "a", "アイス", "aisu", "ice cream"], ["イ", "i", "インク", "inku", "tinta"], ["ウ", "u", "ウイルス", "uirusu", "virus"], ["エ", "e", "エアコン", "eakon", "aircon"], ["オ", "o", "オレンジ", "orenji", "dalandan (orange)"],
  ["カ", "ka", "カメラ", "kamera", "camera"], ["キ", "ki", "キロ", "kiro", "kilo"], ["ク", "ku", "クッキー", "kukkii", "cookie"], ["ケ", "ke", "ケーキ", "keeki", "cake"], ["コ", "ko", "コーヒー", "koohii", "kape"],
  ["サ", "sa", "サラダ", "sarada", "salad"], ["シ", "shi", "シャツ", "shatsu", "t-shirt"], ["ス", "su", "スプーン", "supuun", "kutsara"], ["セ", "se", "セーター", "seetaa", "sweater"], ["ソ", "so", "ソファ", "sofa", "sofa"],
  ["タ", "ta", "タクシー", "takushii", "taxi"], ["チ", "chi", "チーズ", "chiizu", "keso"], ["ツ", "tsu", "ツアー", "tsuaa", "tour"], ["テ", "te", "テレビ", "terebi", "TV"], ["ト", "to", "トマト", "tomato", "kamatis"],
  ["ナ", "na", "ナイフ", "naifu", "kutsilyo"], ["ニ", "ni", "ニュース", "nyuusu", "balita"], ["ヌ", "nu", "ヌードル", "nuudoru", "noodles"], ["ネ", "ne", "ネクタイ", "nekutai", "kurbata"], ["ノ", "no", "ノート", "nooto", "notebook"],
  ["ハ", "ha", "ハンバーガー", "hanbaagaa", "hamburger"], ["ヒ", "hi", "ヒーター", "hiitaa", "heater"], ["フ", "fu", "フォーク", "fooku", "tinidor"], ["ヘ", "he", "ヘリコプター", "herikoputaa", "helicopter"], ["ホ", "ho", "ホテル", "hoteru", "hotel"],
  ["マ", "ma", "マスク", "masuku", "face mask"], ["ミ", "mi", "ミルク", "miruku", "gatas"], ["ム", "mu", "ムービー", "muubii", "pelikula"], ["メ", "me", "メロン", "meron", "melon"], ["モ", "mo", "モデル", "moderu", "modelo"],
  ["ヤ", "ya", "ヤード", "yaado", "yarda"], null, ["ユ", "yu", "ユニフォーム", "yunifoomu", "uniporme"], null, ["ヨ", "yo", "ヨーグルト", "yooguruto", "yogurt"],
  ["ラ", "ra", "ラジオ", "rajio", "radyo"], ["リ", "ri", "リボン", "ribon", "laso"], ["ル", "ru", "ルール", "ruuru", "patakaran"], ["レ", "re", "レモン", "remon", "lemon"], ["ロ", "ro", "ロボット", "robotto", "robot"],
  ["ワ", "wa", "ワイン", "wain", "alak (wine)"], null, null, null, ["ヲ", "wo", "", "", "Bihirang gamitin; kapareho ng を"],
  ["ン", "n", "パン", "pan", "tinapay"], null, null, null, null,
];

// ───────────── Dakuten (゛) at Handakuten (゜) ─────────────
const H_DAKUTEN: Cell[] = [
  ["が", "ga", "がっこう", "gakkou", "paaralan"], ["ぎ", "gi", "ぎんこう", "ginkou", "bangko"], ["ぐ", "gu", "ぐあい", "guai", "pakiramdam (kalagayan ng katawan)"], ["げ", "ge", "げんき", "genki", "malusog, masigla"], ["ご", "go", "ごはん", "gohan", "kanin, pagkain"],
  ["ざ", "za", "ざっし", "zasshi", "magasin"], ["じ", "ji", "じかん", "jikan", "oras"], ["ず", "zu", "ずつう", "zutsuu", "sakit ng ulo"], ["ぜ", "ze", "ぜんぶ", "zenbu", "lahat"], ["ぞ", "zo", "ぞう", "zou", "elepante"],
  ["だ", "da", "だいがく", "daigaku", "unibersidad"], ["ぢ", "ji", "はなぢ", "hanaji", "balinguyngoy (bihira ang ぢ; kadalasan じ ang gamit)"], ["づ", "zu", "つづく", "tsuzuku", "magpatuloy (bihira ang づ; kadalasan ず ang gamit)"], ["で", "de", "でんわ", "denwa", "telepono"], ["ど", "do", "どようび", "doyoubi", "Sabado"],
  ["ば", "ba", "ばんごはん", "bangohan", "hapunan"], ["び", "bi", "びん", "bin", "bote"], ["ぶ", "bu", "ぶたにく", "butaniku", "karne ng baboy"], ["べ", "be", "べんとう", "bentou", "baon"], ["ぼ", "bo", "ぼうし", "boushi", "sombrero"],
  ["ぱ", "pa", "かんぱい", "kanpai", "tagay! (cheers)"], ["ぴ", "pi", "えんぴつ", "enpitsu", "lapis"], ["ぷ", "pu", "てんぷら", "tenpura", "tempura"], ["ぺ", "pe", "ぺらぺら", "perapera", "matatas magsalita"], ["ぽ", "po", "さんぽ", "sanpo", "paglalakad-lakad"],
];

const K_DAKUTEN: Cell[] = [
  ["ガ", "ga", "ガス", "gasu", "gas"], ["ギ", "gi", "ギター", "gitaa", "gitara"], ["グ", "gu", "グラス", "gurasu", "baso"], ["ゲ", "ge", "ゲーム", "geemu", "laro (game)"], ["ゴ", "go", "ゴミ", "gomi", "basura"],
  ["ザ", "za", "ピザ", "piza", "pizza"], ["ジ", "ji", "ジム", "jimu", "gym"], ["ズ", "zu", "ズボン", "zubon", "pantalon"], ["ゼ", "ze", "ゼロ", "zero", "zero"], ["ゾ", "zo", "ゾンビ", "zonbi", "zombie"],
  ["ダ", "da", "ダンス", "dansu", "sayaw"], ["ヂ", "ji", "", "", "Halos hindi ginagamit; ジ ang karaniwan"], ["ヅ", "zu", "", "", "Halos hindi ginagamit; ズ ang karaniwan"], ["デ", "de", "デパート", "depaato", "department store"], ["ド", "do", "ドア", "doa", "pinto"],
  ["バ", "ba", "バス", "basu", "bus"], ["ビ", "bi", "ビル", "biru", "gusali (building)"], ["ブ", "bu", "ブラシ", "burashi", "brush, sipilyo"], ["ベ", "be", "ベッド", "beddo", "kama"], ["ボ", "bo", "ボール", "booru", "bola"],
  ["パ", "pa", "パスポート", "pasupooto", "pasaporte"], ["ピ", "pi", "ピアノ", "piano", "piano"], ["プ", "pu", "プール", "puuru", "swimming pool"], ["ペ", "pe", "ペン", "pen", "bolpen"], ["ポ", "po", "ポスト", "posuto", "mailbox"],
];

// ───────────── Combo (Yōon): nasa kolum na a / u / o ─────────────
const H_COMBO: Cell[] = [
  ["きゃ", "kya", "おきゃくさん", "okyakusan", "customer, bisita"], null, ["きゅ", "kyu", "きゅうけい", "kyuukei", "break, pahinga (sa trabaho)"], null, ["きょ", "kyo", "きょう", "kyou", "ngayong araw"],
  ["しゃ", "sha", "しゃしん", "shashin", "litrato"], null, ["しゅ", "shu", "しゅくだい", "shukudai", "takdang-aralin"], null, ["しょ", "sho", "しょくどう", "shokudou", "kainan, canteen"],
  ["ちゃ", "cha", "おちゃ", "ocha", "tsaa"], null, ["ちゅ", "chu", "ちゅうい", "chuui", "ingat! babala"], null, ["ちょ", "cho", "ちょっと", "chotto", "sandali, kaunti"],
  ["にゃ", "nya", "こんにゃく", "konnyaku", "konnyaku (pagkaing parang gulaman)"], null, ["にゅ", "nyu", "ぎゅうにゅう", "gyuunyuu", "gatas"], null, ["にょ", "nyo", "にょうぼう", "nyoubou", "asawang babae (lumang salita)"],
  ["ひゃ", "hya", "ひゃく", "hyaku", "isang daan (100)"], null, ["ひゅ", "hyu", "ひゅうひゅう", "hyuuhyuu", "tunog ng malakas na hangin"], null, ["ひょ", "hyo", "ひょう", "hyou", "talaan (table)"],
  ["みゃ", "mya", "みゃく", "myaku", "pulso"], null, ["みゅ", "myu", "", "", "Bihira sa hiragana; madalas sa katakana (ミュージック)"], null, ["みょ", "myo", "みょうじ", "myouji", "apelyido"],
  ["りゃ", "rya", "りゃくご", "ryakugo", "pinaikling salita"], null, ["りゅ", "ryu", "りゅうがくせい", "ryuugakusei", "foreign student"], null, ["りょ", "ryo", "りょうり", "ryouri", "luto, pagkain"],
  ["ぎゃ", "gya", "ぎゃく", "gyaku", "baligtad"], null, ["ぎゅ", "gyu", "ぎゅうにく", "gyuuniku", "karne ng baka"], null, ["ぎょ", "gyo", "ぎょうざ", "gyouza", "gyoza (dumpling)"],
  ["じゃ", "ja", "じゃがいも", "jagaimo", "patatas"], null, ["じゅ", "ju", "じゅうしょ", "juusho", "address"], null, ["じょ", "jo", "じょうず", "jouzu", "magaling"],
  ["びゃ", "bya", "さんびゃく", "sanbyaku", "tatlong daan (300)"], null, ["びゅ", "byu", "", "", "Bihira sa hiragana; madalas sa katakana (ビュッフェ)"], null, ["びょ", "byo", "びょういん", "byouin", "ospital"],
  ["ぴゃ", "pya", "はっぴゃく", "happyaku", "walong daan (800)"], null, ["ぴゅ", "pyu", "ぴゅうぴゅう", "pyuupyuu", "sipol ng hangin"], null, ["ぴょ", "pyo", "はっぴょう", "happyou", "anunsyo, presentation"],
];

const K_COMBO: Cell[] = [
  ["キャ", "kya", "キャベツ", "kyabetsu", "repolyo"], null, ["キュ", "kyu", "バーベキュー", "baabekyuu", "barbecue"], null, ["キョ", "kyo", "キョウコ", "Kyouko", "pangalan ng babae (Kyouko)"],
  ["シャ", "sha", "シャワー", "shawaa", "shower"], null, ["シュ", "shu", "シューズ", "shuuzu", "sapatos"], null, ["ショ", "sho", "ショッピング", "shoppingu", "pamimili (shopping)"],
  ["チャ", "cha", "チャンス", "chansu", "pagkakataon"], null, ["チュ", "chu", "チューリップ", "chuurippu", "tulip"], null, ["チョ", "cho", "チョコレート", "chokoreeto", "tsokolate"],
  ["ニャ", "nya", "ニャー", "nyaa", "ngiyaw ng pusa"], null, ["ニュ", "nyu", "メニュー", "menyuu", "menu"], null, ["ニョ", "nyo", "", "", "Bihirang gamitin"],
  ["ヒャ", "hya", "", "", "Bihirang gamitin"], null, ["ヒュ", "hyu", "ヒューズ", "hyuuzu", "fuse (sa kuryente)"], null, ["ヒョ", "hyo", "", "", "Bihirang gamitin"],
  ["ミャ", "mya", "ミャンマー", "myanmaa", "Myanmar"], null, ["ミュ", "myu", "ミュージック", "myuujikku", "musika"], null, ["ミョ", "myo", "", "", "Bihirang gamitin"],
  ["リャ", "rya", "", "", "Bihirang gamitin"], null, ["リュ", "ryu", "リュック", "ryukku", "backpack"], null, ["リョ", "ryo", "", "", "Bihirang gamitin"],
  ["ギャ", "gya", "ギャグ", "gyagu", "biro (gag)"], null, ["ギュ", "gyu", "", "", "Bihirang gamitin"], null, ["ギョ", "gyo", "", "", "Bihirang gamitin"],
  ["ジャ", "ja", "ジャケット", "jaketto", "dyaket"], null, ["ジュ", "ju", "ジュース", "juusu", "juice"], null, ["ジョ", "jo", "ジョギング", "jogingu", "jogging"],
  ["ビャ", "bya", "", "", "Bihirang gamitin"], null, ["ビュ", "byu", "ビュッフェ", "byuffe", "buffet"], null, ["ビョ", "byo", "", "", "Bihirang gamitin"],
  ["ピャ", "pya", "", "", "Bihirang gamitin"], null, ["ピュ", "pyu", "コンピューター", "konpyuutaa", "kompyuter"], null, ["ピョ", "pyo", "", "", "Bihirang gamitin"],
];

export const GRID: Record<Script, Cell[]> = {
  hiragana: [...H_BASIC, ...H_DAKUTEN, ...H_COMBO],
  katakana: [...K_BASIC, ...K_DAKUTEN, ...K_COMBO],
};

export const TITLE: Record<Script, string> = { hiragana: "Hiragana", katakana: "Katakana" };

/** Mga seksyon ng chart. Ang `rows` ay [simula, dulo) na hanay sa GRID. */
export const SECTIONS: { id: SectionId; title: string; desc: string; rows: [number, number] }[] = [
  { id: "basic", title: "Pangunahin", desc: "Ang 46 na pangunahing letra. Dito ka magsimula.", rows: [0, 11] },
  {
    id: "dakuten",
    title: "Dakuten (゛) at Handakuten (゜)",
    desc: "Dalawang maliit na guhit (゛) sa か・さ・た・は: nagiging g・z・d・b ang tunog. Maliit na bilog (゜) sa は: nagiging p.",
    rows: [11, 16],
  },
  {
    id: "combo",
    title: "Combo (Yōon)",
    desc: "Letrang nagtatapos sa -i (き, し, ち…) + maliit na ゃ・ゅ・ょ. Hal. き + ゃ = きゃ (kya). Isang pantig lang ang basa, hindi \"ki-ya\".",
    rows: [16, 27],
  },
];

export const ROW_COUNT = 27;

function sectionOf(row: number): SectionId {
  return SECTIONS.find((s) => row >= s.rows[0] && row < s.rows[1])?.id ?? "basic";
}

export function kanaList(script: Script): Kana[] {
  return GRID[script].flatMap((g, i) => {
    const row = Math.floor(i / 5);
    return g ? [{ k: g[0], r: g[1], w: g[2], wr: g[3], m: g[4], row, sec: sectionOf(row) }] : [];
  });
}

/** Unang letra ng hanay, pang-label (hal. "か"). */
export function rowLabel(script: Script, row: number): string {
  return GRID[script].slice(row * 5, row * 5 + 5).find((c) => c)?.[0] ?? "";
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
