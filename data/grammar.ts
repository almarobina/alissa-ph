export type Halimbawa = { jp: string; romaji: string; tl: string };

export type Tanong = {
  /** Tagubilin o tanong sa Tagalog. */
  prompt: string;
  /** Pangungusap na may ＿＿ (opsyonal). */
  q?: string;
  choices: string[];
  /** Index ng tamang sagot sa `choices`. */
  answer: number;
  /** Paliwanag pagkatapos sumagot. */
  explain: string;
};

export type Aralin = {
  id: string;
  title: string;
  /** Maikling buod para sa listahan. */
  sub: string;
  pattern: string[];
  paliwanag: string[];
  halimbawa: Halimbawa[];
  tip: string;
  quiz: Tanong[];
};

export const ARALIN: Aralin[] = [
  {
    id: "desu",
    title: "です: \"Ako ay…\"",
    sub: "Pagpapakilala, negative at tanong",
    pattern: ["A は B です。", "A は B じゃありません。", "A は B ですか。"],
    paliwanag: [
      "Ang A は B です ay \"Ang A ay B.\" Magalang na paraan ng pagsasabi kung sino o ano ang isang tao o bagay.",
      "Kapag particle, \"wa\" ang basa sa は, hindi \"ha\".",
      "Negative: palitan ang です ng じゃありません (o ではありません, mas pormal).",
      "Tanong: idagdag ang か sa dulo. Hindi na kailangan ang \"?\".",
    ],
    halimbawa: [
      { jp: "わたしは マリアです。", romaji: "Watashi wa Maria desu.", tl: "Ako si Maria." },
      { jp: "わたしは フィリピンじんです。", romaji: "Watashi wa Firipinjin desu.", tl: "Pilipino ako." },
      { jp: "たなかさんは いしゃじゃありません。", romaji: "Tanaka-san wa isha ja arimasen.", tl: "Hindi doktor si Tanaka-san." },
      { jp: "マリアさんは かいごしですか。", romaji: "Maria-san wa kaigoshi desu ka.", tl: "Caregiver ka ba, Maria?" },
    ],
    tip: "Huwag idugtong ang さん sa sarili mong pangalan, sa pangalan lang ng iba. Iwasan din ang あなた (ikaw); mas magalang ang pangalan + さん.",
    quiz: [
      { prompt: "Punan ang patlang:", q: "わたし＿＿ マリアです。", choices: ["は", "を", "に", "の"], answer: 0, explain: "Ang は (wa) ang nagsasabi kung sino o ano ang pinag-uusapan." },
      { prompt: "\"Hindi ako estudyante.\"", q: "わたしは がくせい＿＿。", choices: ["じゃありません", "です", "ですか", "でした"], answer: 0, explain: "Ang じゃありません ang negative ng です." },
      { prompt: "Paano itatanong ang \"Pilipino ka ba?\"", choices: ["フィリピンじんですか。", "フィリピンじんです。", "フィリピンじんじゃありません。", "フィリピンじんか です。"], answer: 0, explain: "Idagdag ang か sa dulo ng です para maging tanong." },
      { prompt: "Paano binabasa ang は kapag particle?", choices: ["wa", "ha", "o", "e"], answer: 0, explain: "Isinusulat na は pero \"wa\" ang basa kapag particle." },
      { prompt: "Alin ang tamang pagpapakilala sa sarili?", choices: ["わたしは マリアです。", "わたしは マリアさんです。", "マリアさんは わたしです。", "わたしを マリアです。"], answer: 0, explain: "Hindi ginagamit ang さん sa sariling pangalan." },
    ],
  },
  {
    id: "no",
    title: "の: pag-aari",
    sub: "\"Bag ko\", \"kotse ni Tanaka\"",
    pattern: ["A の B", "だれの ですか。"],
    paliwanag: [
      "Ang A の B ay \"B ng A\": わたしの かばん = bag ko.",
      "Ginagamit din sa uri o pinanggalingan: にほんごの ほん = librong Japanese; にほんの くるま = kotseng gawa sa Japan.",
      "Para itanong kung kanino: だれの ですか (kanino ito?).",
    ],
    halimbawa: [
      { jp: "これは わたしの けいたいです。", romaji: "Kore wa watashi no keitai desu.", tl: "Cellphone ko ito." },
      { jp: "マリアさんの かさですか。", romaji: "Maria-san no kasa desu ka.", tl: "Payong ba ito ni Maria?" },
      { jp: "にほんごの せんせいです。", romaji: "Nihongo no sensei desu.", tl: "Guro siya ng Japanese." },
      { jp: "それは だれの ですか。", romaji: "Sore wa dare no desu ka.", tl: "Kanino iyan?" },
    ],
    tip: "Baligtad sa Tagalog ang ayos: sa Japanese, nauuna ang may-ari. \"Bag ni Maria\" = マリアさんの かばん.",
    quiz: [
      { prompt: "\"bag ko\"", q: "わたし＿＿ かばん", choices: ["の", "は", "を", "が"], answer: 0, explain: "Ang の ang nag-uugnay sa may-ari at sa bagay." },
      { prompt: "\"Kotse ni Tanaka-san\"", choices: ["たなかさんの くるま", "くるまの たなかさん", "たなかさんは くるま", "たなかさんを くるま"], answer: 0, explain: "Nauuna ang may-ari: たなかさんの くるま." },
      { prompt: "Ano ang ibig sabihin ng だれの ですか?", choices: ["Kanino ito?", "Sino ito?", "Ano ito?", "Saan ito?"], answer: 0, explain: "だれ = sino; だれの = kanino." },
      { prompt: "Ano ang にほんの くるま?", choices: ["kotseng gawa sa Japan", "kotse papuntang Japan", "kotse sa labas ng Japan", "Japan na kotse ko"], answer: 0, explain: "Ang の ay puwedeng magsabi kung saan galing ang isang bagay." },
      { prompt: "\"guro ng Japanese\"", choices: ["にほんごの せんせい", "せんせいの にほんご", "にほんごは せんせい", "にほんごを せんせい"], answer: 0, explain: "Uri muna, tapos ang pangngalan: にほんごの せんせい." },
    ],
  },
  {
    id: "kore",
    title: "これ・それ・あれ at ここ・そこ・あそこ",
    sub: "Ito, iyan, iyon; dito, diyan, doon",
    pattern: ["これ / それ / あれ / どれ", "この / その / あの / どの + bagay", "ここ / そこ / あそこ / どこ"],
    paliwanag: [
      "これ = ito (malapit sa iyo). それ = iyan (malapit sa kausap). あれ = iyon (malayo sa inyong dalawa). どれ = alin?",
      "Kapag may kasunod na pangngalan, gamitin ang この・その・あの・どの: この かさ = itong payong.",
      "Para sa lugar: ここ = dito, そこ = diyan, あそこ = doon, どこ = saan?",
    ],
    halimbawa: [
      { jp: "これは なんですか。", romaji: "Kore wa nan desu ka.", tl: "Ano ito?" },
      { jp: "それは おにぎりです。", romaji: "Sore wa onigiri desu.", tl: "Onigiri iyan." },
      { jp: "この かさは いくらですか。", romaji: "Kono kasa wa ikura desu ka.", tl: "Magkano itong payong?" },
      { jp: "トイレは どこですか。", romaji: "Toire wa doko desu ka.", tl: "Saan ang CR?" },
      { jp: "トイレは あそこです。", romaji: "Toire wa asoko desu.", tl: "Doon ang CR." },
    ],
    tip: "Ang 「〜は どこですか」 ang isa sa pinakamagagamit mong pangungusap pagdating sa Japan: えきは どこですか, びょういんは どこですか.",
    quiz: [
      { prompt: "Hawak mo ang isang bagay. \"Ano ito?\"", q: "＿＿は なんですか。", choices: ["これ", "それ", "あれ", "どれ"], answer: 0, explain: "これ ang ginagamit para sa bagay na malapit sa nagsasalita." },
      { prompt: "\"itong payong\"", q: "＿＿ かさ", choices: ["この", "これ", "ここ", "どの"], answer: 0, explain: "May kasunod na pangngalan (かさ), kaya この ang gamit, hindi これ." },
      { prompt: "\"Saan ang istasyon?\"", q: "えきは ＿＿ですか。", choices: ["どこ", "どれ", "なん", "だれ"], answer: 0, explain: "どこ = saan." },
      { prompt: "Malayo sa inyong dalawa ang bagay. \"Ano iyon?\"", choices: ["あれは なんですか。", "これは なんですか。", "それは なんですか。", "どれは なんですか。"], answer: 0, explain: "あれ ang para sa malayo sa nagsasalita at sa kausap." },
      { prompt: "\"Magkano?\"", choices: ["いくらですか。", "いつですか。", "どこですか。", "だれですか。"], answer: 0, explain: "いくら = magkano." },
    ],
  },
  {
    id: "masu",
    title: "ます: pandiwa (ngayon at bukas)",
    sub: "Kumakain, pupunta, hindi umiinom",
    pattern: ["〜ます (ginagawa / gagawin)", "〜ません (hindi ginagawa / hindi gagawin)", "〜ますか (tanong)"],
    paliwanag: [
      "Magalang na anyo ng pandiwa ang 〜ます. Ito ang gamitin sa amo, sa customer at sa hindi mo kakilala.",
      "Walang hiwalay na future tense: ang いきます ay \"pumupunta\" o \"pupunta\", depende sa oras na binanggit.",
      "Negative: palitan ang ます ng ません. たべます → たべません.",
      "Tanong: idagdag ang か. わかりますか = Naiintindihan mo ba?",
    ],
    halimbawa: [
      { jp: "まいにち ごはんを たべます。", romaji: "Mainichi gohan o tabemasu.", tl: "Kumakain ako ng kanin araw-araw." },
      { jp: "あした しごとに いきます。", romaji: "Ashita shigoto ni ikimasu.", tl: "Papasok ako sa trabaho bukas." },
      { jp: "おさけを のみません。", romaji: "Osake o nomimasen.", tl: "Hindi ako umiinom ng alak." },
      { jp: "にほんごが わかりますか。", romaji: "Nihongo ga wakarimasu ka.", tl: "Naiintindihan mo ba ang Japanese?" },
    ],
    tip: "Sa trabaho, laging ます form. Kahit hindi perpekto ang grammar mo, magalang ka pa ring pakinggan.",
    quiz: [
      { prompt: "\"Hindi ako kumakain ng karne.\"", q: "にくを たべ＿＿。", choices: ["ません", "ます", "ました", "ませんでした"], answer: 0, explain: "Ang ません ang negative ng ます." },
      { prompt: "\"Pupunta ako bukas.\"", choices: ["あした いきます。", "あした いきました。", "あした いきません。", "あした いきませんでした。"], answer: 0, explain: "Ginagamit ang ます para sa hinaharap din." },
      { prompt: "Ano ang negative ng のみます?", choices: ["のみません", "のみました", "のみないです", "のまます"], answer: 0, explain: "のみます → のみません." },
      { prompt: "\"Naiintindihan mo ba?\"", choices: ["わかりますか。", "わかりました。", "わかりません。", "わかりますね。"], answer: 0, explain: "Idagdag ang か para maging tanong." },
      { prompt: "Kailan ginagamit ang 〜ます?", choices: ["ngayon at sa hinaharap", "nakaraan lang", "utos lang", "tanong lang"], answer: 0, explain: "Para sa nakaraan, 〜ました ang gamit." },
    ],
  },
  {
    id: "mashita",
    title: "ました: nakaraan",
    sub: "Kumain, hindi pumasok, day off kahapon",
    pattern: ["〜ました (ginawa)", "〜ませんでした (hindi ginawa)", "〜でした / 〜じゃありませんでした"],
    paliwanag: [
      "Nakaraan: palitan ang ます ng ました. たべます → たべました (kumain).",
      "Negative na nakaraan: 〜ませんでした. たべませんでした = hindi kumain.",
      "Para sa です: でした (noon) at じゃありませんでした (hindi … noon).",
    ],
    halimbawa: [
      { jp: "きのう すしを たべました。", romaji: "Kinou sushi o tabemashita.", tl: "Kumain ako ng sushi kahapon." },
      { jp: "けさ ７じに おきました。", romaji: "Kesa shichi-ji ni okimashita.", tl: "Gumising ako nang 7 kaninang umaga." },
      { jp: "きのう しごとに いきませんでした。", romaji: "Kinou shigoto ni ikimasen deshita.", tl: "Hindi ako pumasok sa trabaho kahapon." },
      { jp: "きのうは やすみでした。", romaji: "Kinou wa yasumi deshita.", tl: "Day off ko kahapon." },
    ],
    tip: "Kapag tinanong ka ng amo kung tapos na ang trabaho: 「はい、おわりました」 (Opo, tapos na).",
    quiz: [
      { prompt: "\"Kumain ako kahapon.\"", q: "きのう たべ＿＿。", choices: ["ました", "ます", "ません", "ませんでした"], answer: 0, explain: "Ang ました ang nakaraan ng ます." },
      { prompt: "\"Hindi ako uminom.\"", choices: ["のみませんでした。", "のみました。", "のみません。", "のみます。"], answer: 0, explain: "Negative na nakaraan: 〜ませんでした." },
      { prompt: "\"Day off ko kahapon.\"", q: "きのうは やすみ＿＿。", choices: ["でした", "です", "ました", "じゃありません"], answer: 0, explain: "Sa pangngalan, でした ang nakaraan ng です." },
      { prompt: "Ano ang ibig sabihin ng いきました?", choices: ["pumunta", "pupunta", "hindi pumunta", "hindi pupunta"], answer: 0, explain: "〜ました = ginawa na (nakaraan)." },
      { prompt: "Negative na nakaraan ng みます:", choices: ["みませんでした", "みました", "みません", "みないでした"], answer: 0, explain: "みます → みませんでした." },
    ],
  },
  {
    id: "particles",
    title: "を・に・で: mga particle ng kilos",
    sub: "Ano, saan, kailan, paano",
    pattern: ["bagay を + pandiwa", "lugar / oras に", "lugar ng gawain / sasakyan で"],
    paliwanag: [
      "を (binabasang \"o\"): ang bagay na ginagawan ng kilos. みずを のみます = umiinom ng tubig.",
      "に: ang pupuntahan, at tiyak na oras. えきに いきます; ７じに おきます.",
      "へ (binabasang \"e\"): direksyon; kapareho ng に kapag pupunta.",
      "で: kung saan ginagawa ang kilos, o kung ano ang gamit. かいしゃで はたらきます; バスで いきます.",
    ],
    halimbawa: [
      { jp: "コーヒーを のみます。", romaji: "Koohii o nomimasu.", tl: "Iinom ako ng kape." },
      { jp: "９じに かいしゃに いきます。", romaji: "Ku-ji ni kaisha ni ikimasu.", tl: "Papasok ako sa kumpanya nang alas-9." },
      { jp: "でんしゃで きました。", romaji: "Densha de kimashita.", tl: "Nag-tren ako papunta rito." },
      { jp: "スーパーで やさいを かいます。", romaji: "Suupaa de yasai o kaimasu.", tl: "Bibili ako ng gulay sa supermarket." },
    ],
    tip: "Madaling tandaan: に = papunta (destination), で = doon mismo ginagawa. \"Pumunta SA opisina\" = に; \"Nagtatrabaho SA opisina\" = で.",
    quiz: [
      { prompt: "\"Kakain ako ng tinapay.\"", q: "パン＿＿ たべます。", choices: ["を", "に", "で", "の"], answer: 0, explain: "Ang を ang tumuturo sa bagay na kinakain." },
      { prompt: "\"Pupunta ako sa istasyon.\"", q: "えき＿＿ いきます。", choices: ["に", "を", "で", "の"], answer: 0, explain: "Ang に ang pupuntahan." },
      { prompt: "\"Nagtatrabaho ako sa kumpanya.\"", q: "かいしゃ＿＿ はたらきます。", choices: ["で", "に", "を", "は"], answer: 0, explain: "で ang lugar kung saan ginagawa ang kilos." },
      { prompt: "\"Nag-bus ako papunta rito.\"", q: "バス＿＿ きました。", choices: ["で", "に", "を", "が"], answer: 0, explain: "で ang gamit o sasakyan." },
      { prompt: "\"Gumigising ako nang 7.\"", q: "７じ＿＿ おきます。", choices: ["に", "で", "を", "の"], answer: 0, explain: "Ginagamit ang に sa tiyak na oras." },
    ],
  },
  {
    id: "adjectives",
    title: "Pang-uri: い at な",
    sub: "Mahal, hindi mahirap, malinis na kuwarto",
    pattern: ["い-adj: たかい → たかくないです", "な-adj: きれい → きれいじゃありません", "たかい かばん / きれいな へや"],
    paliwanag: [
      "い-adjective (nagtatapos sa い): たかい, おおきい, むずかしい. Negative: alisin ang い, idagdag ang くないです: たかくないです.",
      "Espesyal: ang negative ng いい (mabuti) ay よくないです.",
      "な-adjective: きれい, げんき, かんたん, しずか. Negative: じゃありません.",
      "Bago ang pangngalan: diretso ang い-adj (たかい かばん); may な ang な-adj (しずかな へや).",
    ],
    halimbawa: [
      { jp: "この りんごは たかいです。", romaji: "Kono ringo wa takai desu.", tl: "Mahal ang mansanas na ito." },
      { jp: "にほんごは むずかしくないです。", romaji: "Nihongo wa muzukashikunai desu.", tl: "Hindi mahirap ang Japanese." },
      { jp: "へやは きれいです。", romaji: "Heya wa kirei desu.", tl: "Malinis ang kuwarto." },
      { jp: "しずかな まちですね。", romaji: "Shizuka na machi desu ne.", tl: "Tahimik na bayan, ano?" },
    ],
    tip: "Ingat: な-adjective ang きれい kahit nagtatapos sa い. Kaya きれいじゃありません, hindi きれくないです.",
    quiz: [
      { prompt: "Negative ng たかいです:", choices: ["たかくないです", "たかいじゃありません", "たかくです", "たかないです"], answer: 0, explain: "い-adj: alisin ang い + くないです." },
      { prompt: "Negative ng げんきです:", choices: ["げんきじゃありません", "げんくないです", "げんきくないです", "げんきません"], answer: 0, explain: "な-adj ang げんき, kaya じゃありません." },
      { prompt: "\"malinis na kuwarto\"", choices: ["きれいな へや", "きれい へや", "きれいの へや", "きれいい へや"], answer: 0, explain: "May な bago ang pangngalan ang な-adj." },
      { prompt: "Negative ng いいです:", choices: ["よくないです", "いくないです", "いいじゃありません", "いいません"], answer: 0, explain: "Espesyal ang いい: よくないです." },
      { prompt: "\"mahal na bag\"", choices: ["たかい かばん", "たかいな かばん", "たかの かばん", "たかく かばん"], answer: 0, explain: "Diretso ang い-adj bago ang pangngalan." },
    ],
  },
  {
    id: "arimasu",
    title: "あります at います: \"may\"",
    sub: "May bagay, may tao o hayop",
    pattern: ["lugar に bagay が あります", "lugar に tao/hayop が います", "ありません / いません"],
    paliwanag: [
      "あります = may (bagay, halaman; walang buhay). います = may (tao, hayop; may buhay).",
      "Ayos: lugar に + bagay が + あります. つくえの うえに ほんが あります = May libro sa ibabaw ng mesa.",
      "Para sabihin kung nasaan: bagay は lugar に あります. コンビニは えきの まえに あります.",
      "Negative: ありません / いません.",
    ],
    halimbawa: [
      { jp: "コンビニは えきの まえに あります。", romaji: "Konbini wa eki no mae ni arimasu.", tl: "Nasa harap ng istasyon ang konbini." },
      { jp: "へやに ねこが います。", romaji: "Heya ni neko ga imasu.", tl: "May pusa sa kuwarto." },
      { jp: "きょうは じかんが ありません。", romaji: "Kyou wa jikan ga arimasen.", tl: "Wala akong oras ngayon." },
      { jp: "かぞくは フィリピンに います。", romaji: "Kazoku wa Firipin ni imasu.", tl: "Nasa Pilipinas ang pamilya ko." },
    ],
    tip: "Tanong ito sa tindahan: 「〜は ありますか」 = Mayroon ba kayong…? Halimbawa: 「マスクは ありますか」.",
    quiz: [
      { prompt: "\"May aso.\"", q: "いぬが ＿＿。", choices: ["います", "あります", "です", "します"], answer: 0, explain: "May buhay ang aso, kaya います." },
      { prompt: "\"May libro.\"", q: "ほんが ＿＿。", choices: ["あります", "います", "です", "します"], answer: 0, explain: "Walang buhay ang libro, kaya あります." },
      { prompt: "\"Wala akong pera.\"", choices: ["おかねが ありません。", "おかねが いません。", "おかねが あります。", "おかねじゃありません。"], answer: 0, explain: "Bagay ang pera: ありません." },
      { prompt: "\"Nasa Japan ang ate ko.\"", choices: ["あねは にほんに います。", "あねは にほんに あります。", "あねは にほんで います。", "あねを にほんに います。"], answer: 0, explain: "Tao ang ate, kaya います; lugar + に." },
      { prompt: "Punan ang patlang:", q: "つくえ＿＿ ほんが あります。", choices: ["に", "を", "で", "は"], answer: 0, explain: "Sa あります/います, に ang ginagamit sa lugar." },
    ],
  },
  {
    id: "tai",
    title: "〜たいです: \"gusto kong…\"",
    sub: "Gusto kong kumain, ayokong pumunta",
    pattern: ["pandiwa (alisin ang ます) + たいです", "〜たくないです (ayaw)"],
    paliwanag: [
      "Alisin ang ます at idagdag ang たいです: たべます → たべたいです (gusto kong kumain).",
      "Ayaw: 〜たくないです. のみたくないです = ayokong uminom.",
      "Tanong sa kausap: なにを たべたいですか = Ano ang gusto mong kainin?",
      "Para sa sarili mo lang (at sa tanong sa kausap); hindi ito ginagamit para sabihin ang gusto ng ibang tao.",
    ],
    halimbawa: [
      { jp: "みずを のみたいです。", romaji: "Mizu o nomitai desu.", tl: "Gusto kong uminom ng tubig." },
      { jp: "にほんで はたらきたいです。", romaji: "Nihon de hatarakitai desu.", tl: "Gusto kong magtrabaho sa Japan." },
      { jp: "いま たべたくないです。", romaji: "Ima tabetakunai desu.", tl: "Ayokong kumain ngayon." },
      { jp: "なにを かいたいですか。", romaji: "Nani o kaitai desu ka.", tl: "Ano ang gusto mong bilhin?" },
    ],
    tip: "Sa job interview, magandang sagot ang 「にほんで はたらきたいです」 at 「にほんごを べんきょうしたいです」.",
    quiz: [
      { prompt: "\"Gusto kong pumunta sa Japan.\"", choices: ["にほんに いきたいです。", "にほんに いきます。", "にほんに いきました。", "にほんに いきたくないです。"], answer: 0, explain: "いきます → いきたいです." },
      { prompt: "Gawing \"gusto\" ang のみます:", choices: ["のみたいです", "のむたいです", "のみますたい", "のみたです"], answer: 0, explain: "Alisin ang ます + たいです." },
      { prompt: "\"Ayokong kumain.\"", choices: ["たべたくないです", "たべたいじゃありません", "たべません たい", "たべたいません"], answer: 0, explain: "Negative ng たい: たくないです." },
      { prompt: "\"Ano ang gusto mong kainin?\"", choices: ["なにを たべたいですか。", "なにを たべましたか。", "なにを たべますか。", "なにが たべですか。"], answer: 0, explain: "Tanong: 〜たいですか." },
      { prompt: "Gawing \"gusto\" ang みます (manood):", choices: ["みたいです", "みるたいです", "みますたいです", "みたくです"], answer: 0, explain: "み(ます) + たいです = みたいです." },
    ],
  },
  {
    id: "te",
    title: "〜てください: pakiusap",
    sub: "Sandali lang po, pakiulit po",
    pattern: ["te-form + ください"],
    paliwanag: [
      "Magalang na paghiling ang te-form + ください: \"Pakiusap, (gawin)\".",
      "Ang te-form ay isang anyo ng pandiwa. Kabisaduhin muna ang mga madalas gamitin: まって (maghintay), みて (tumingin), かいて (isulat), すわって (umupo), はなして (magsalita), いって (sabihin; pumunta).",
      "Sa ilang pandiwa tulad ng たべます, みます, おきます at ねます: alisin lang ang ます + て. たべます → たべて.",
      "Iba-iba ang iba: のみます → のんで, かきます → かいて, まちます → まって. Matututunan mo ang mga ito habang ginagamit.",
    ],
    halimbawa: [
      { jp: "ちょっと まって ください。", romaji: "Chotto matte kudasai.", tl: "Sandali lang po." },
      { jp: "ゆっくり はなして ください。", romaji: "Yukkuri hanashite kudasai.", tl: "Pakibagalan po ang pagsasalita." },
      { jp: "もう いちど いって ください。", romaji: "Mou ichido itte kudasai.", tl: "Pakiulit po." },
      { jp: "ここに なまえを かいて ください。", romaji: "Koko ni namae o kaite kudasai.", tl: "Pakisulat po ang pangalan dito." },
    ],
    tip: "Ang 「ゆっくり はなして ください」 at 「もう いちど いって ください」 ang pinakamatalik mong kaibigan sa unang buwan sa Japan. Huwag mahiyang gamitin!",
    quiz: [
      { prompt: "\"Sandali lang po.\"", choices: ["ちょっと まって ください。", "ちょっと まちます。", "ちょっと まって います。", "ちょっと まちたいです。"], answer: 0, explain: "まちます → まって + ください." },
      { prompt: "\"Pakiulit po.\"", choices: ["もう いちど いって ください。", "もう いちど いきます。", "もう いちど いいです。", "もう いちど いいました。"], answer: 0, explain: "いって ください = pakisabi (ulit)." },
      { prompt: "Te-form ng たべます:", choices: ["たべて", "たべって", "たんで", "たべいて"], answer: 0, explain: "Alisin ang ます + て." },
      { prompt: "Te-form ng かきます (sumulat):", choices: ["かいて", "かきて", "かって", "かんで"], answer: 0, explain: "Ang 〜きます ay nagiging 〜いて: かきます → かいて." },
      { prompt: "\"Pakibagalan po ang pagsasalita.\"", choices: ["ゆっくり はなして ください。", "ゆっくり はなします。", "はやく はなして ください。", "ゆっくり はなしたいです。"], answer: 0, explain: "ゆっくり = dahan-dahan; はなして ください = pakisalita." },
    ],
  },
  {
    id: "permission",
    title: "〜てもいいですか / 〜てはいけません",
    sub: "Puwede po bang…? Bawal ang…",
    pattern: ["te-form + も いいですか (puwede ba?)", "te-form + は いけません (bawal)"],
    paliwanag: [
      "Paghingi ng pahintulot: te-form + も いいですか. トイレに いっても いいですか = Puwede po bang pumunta sa CR?",
      "Pagsagot ng oo: はい、いいですよ. Malumanay na pagtanggi: すみません、ちょっと… (hindi na kailangang tapusin).",
      "Pagbabawal: te-form + は いけません. ここで しゃしんを とっては いけません = Bawal kumuha ng litrato rito.",
    ],
    halimbawa: [
      { jp: "トイレに いっても いいですか。", romaji: "Toire ni itte mo ii desu ka.", tl: "Puwede po bang pumunta sa CR?" },
      { jp: "まどを あけても いいですか。", romaji: "Mado o akete mo ii desu ka.", tl: "Puwede po bang buksan ang bintana?" },
      { jp: "はい、いいですよ。", romaji: "Hai, ii desu yo.", tl: "Oo, sige." },
      { jp: "ここで しゃしんを とっては いけません。", romaji: "Koko de shashin o totte wa ikemasen.", tl: "Bawal kumuha ng litrato rito." },
    ],
    tip: "Sa trabaho, magtanong muna bago gawin ang hindi ka sigurado. Ang 「〜ても いいですか」 ay nagpapakita na magalang at maingat ka.",
    quiz: [
      { prompt: "\"Puwede po bang umupo?\" (すわります)", choices: ["すわっても いいですか。", "すわって ください。", "すわっては いけません。", "すわりたいです。"], answer: 0, explain: "te-form + も いいですか = puwede ba?" },
      { prompt: "\"Bawal manigarilyo rito.\" (すいます)", choices: ["ここで たばこを すっては いけません。", "ここで たばこを すっても いいです。", "ここで たばこを すって ください。", "ここで たばこを すいます。"], answer: 0, explain: "te-form + は いけません = bawal." },
      { prompt: "Paano sasabihin ang \"Oo, sige\"?", choices: ["はい、いいですよ。", "はい、いけません。", "いいえ、いいです。", "はい、ください。"], answer: 0, explain: "はい、いいですよ ang karaniwang pagpayag." },
      { prompt: "Ano ang ibig sabihin ng 〜ては いけません?", choices: ["bawal", "puwede", "gusto", "pakiusap"], answer: 0, explain: "Pagbabawal ang いけません." },
      { prompt: "\"Puwede na po bang umuwi?\" (かえります)", choices: ["かえっても いいですか。", "かえって ください。", "かえりたいです。", "かえりましたか。"], answer: 0, explain: "かえります → かえって + も いいですか." },
    ],
  },
];
