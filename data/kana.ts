export const SCRIPTS = ["hiragana", "katakana"] as const;
export type Script = (typeof SCRIPTS)[number];

/** [kana, romaji, halimbawang salita, romaji ng salita, kahulugan sa Tagalog] */
export type Cell = [string, string, string, string, string] | null;

export type Kana = { k: string; r: string; w: string; wr: string; m: string; row: number };

// 5 kolum bawat hanay (a i u e o). Ang null ay bakanteng puwesto sa chart.
const HIRAGANA: Cell[] = [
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

const KATAKANA: Cell[] = [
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

export const GRID: Record<Script, Cell[]> = { hiragana: HIRAGANA, katakana: KATAKANA };

export const TITLE: Record<Script, string> = { hiragana: "Hiragana", katakana: "Katakana" };

export function kanaList(script: Script): Kana[] {
  return GRID[script].flatMap((g, i) =>
    g ? [{ k: g[0], r: g[1], w: g[2], wr: g[3], m: g[4], row: Math.floor(i / 5) }] : []
  );
}

export const ROW_COUNT = 11;

/** Unang letra ng hanay, pang-label (hal. "か"). */
export function rowLabel(script: Script, row: number): string {
  return GRID[script][row * 5]?.[0] ?? "";
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
