/**
 * Pagkumpara ng narinig ng speech recognition sa tamang sagot.
 * Madalas mag-output ng kanji ang recognizer, kaya kino-convert muna sa kana
 * ang mga karaniwang salita bago i-compare.
 */
const READINGS: [string, string][] = (
  [
    ["お願い", "おねがい"], ["願い", "ねがい"], ["初め", "はじめ"], ["始め", "はじめ"],
    ["大丈夫", "だいじょうぶ"], ["今日", "きょう"], ["元気", "げんき"], ["一緒", "いっしょ"],
    ["ご飯", "ごはん"], ["御飯", "ごはん"], ["時間", "じかん"], ["毛布", "もうふ"],
    ["持って", "もって"], ["歩き", "あるき"], ["来ました", "きました"], ["来て", "きて"],
    ["下さい", "ください"], ["袋", "ふくろ"], ["要り", "いり"], ["温め", "あたため"],
    ["暖め", "あたため"], ["田中", "たなか"], ["少し", "すこし"], ["寒い", "さむい"],
    ["優しい", "やさしい"], ["新しい", "あたらしい"], ["人", "ひと"], ["分から", "わから"],
    ["分かり", "わかり"], ["聞いて", "きいて"], ["有難う", "ありがとう"], ["御座います", "ございます"],
    ["宜しく", "よろしく"], ["此の", "この"], ["私", "わたし"], ["行き", "いき"],
    ["何処", "どこ"], ["頑張り", "がんばり"], ["円", "えん"],
    // ospital
    ["頭", "あたま"], ["痛い", "いたい"], ["昨日", "きのう"], ["熱", "ねつ"], ["薬", "くすり"],
    // tren
    ["新宿", "しんじゅく"], ["電車", "でんしゃ"], ["乗って", "のって"], ["黄色い", "きいろい"],
    ["何番線", "なんばんせん"], ["番線", "ばんせん"], ["何分", "なんぷん"],
    // city hall
    ["住所", "じゅうしょ"], ["登録", "とうろく"], ["字", "じ"],
    // bangko
    ["口座", "こうざ"], ["作り", "つくり"], ["判子", "はんこ"], ["出来", "でき"],
    // apartment
    ["駅", "えき"], ["近く", "ちかく"], ["探して", "さがして"], ["部屋", "へや"], ["見て", "みて"],
    // restawran
    ["二人", "ふたり"], ["2人", "ふたり"], ["二つ", "ふたつ"], ["2つ", "ふたつ"], ["水", "みず"],
    ["会計", "かいけい"], ["御馳走様", "ごちそうさま"], ["ご馳走様", "ごちそうさま"], ["ごちそう様", "ごちそうさま"],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

export function normalize(s: string): string {
  let t = s.normalize("NFKC").toLowerCase();
  for (const [k, v] of READINGS) t = t.split(k).join(v);
  // katakana → hiragana
  t = t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  // tanggalin ang spaces at punctuation
  return t.replace(/[\s\p{P}\p{S}]/gu, "");
}

function levenshtein(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  let prev = Array.from({ length: B.length + 1 }, (_, i) => i);
  for (let i = 1; i <= A.length; i++) {
    const cur = [i];
    for (let j = 1; j <= B.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[B.length];
}

/** 0 hanggang 1: gaano kalapit ang dalawang pangungusap. */
export function similarity(heard: string, expected: string): number {
  const a = normalize(heard);
  const b = normalize(expected);
  const len = Math.max([...a].length, [...b].length);
  if (len === 0) return 0;
  return 1 - levenshtein(a, b) / len;
}

/** Pinakamataas na score sa lahat ng narinig na alternatibo at lahat ng tamang anyo. */
export function bestScore(heard: string[], expected: string[]): number {
  let best = 0;
  for (const h of heard) for (const e of expected) best = Math.max(best, similarity(h, e));
  return best;
}

export const PASS = 0.7;
