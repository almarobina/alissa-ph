/** Isang linya sa usapan. Ang "kausap" ay binabasa ng app; ang "ikaw" ay sinasabi ng user. */
export type Line = {
  who: "kausap" | "ikaw";
  jp: string;
  romaji: string;
  tl: string;
  /** Ibang tamang anyo (hal. may kanji) na puwedeng ibigay ng speech recognition. */
  alt?: string[];
};

export const GRUPO = [
  { id: "trabaho", title: "Trabaho", desc: "Para sa unang araw at sa araw-araw sa trabaho." },
  { id: "araw-araw", title: "Pang-araw-araw", desc: "Pamimili, pagbibiyahe at pagkain sa labas." },
  { id: "opisina", title: "Opisina at serbisyo", desc: "Mga papeles, bangko at paghahanap ng bahay." },
  { id: "kalusugan", title: "Kalusugan", desc: "Pagpapatingin sa doktor at pagsasabi ng nararamdaman." },
] as const;
export type GrupoId = (typeof GRUPO)[number]["id"];

export type Usapan = {
  id: string;
  grupo: GrupoId;
  title: string;
  icon: string;
  desc: string;
  kausap: string;
  /** Payo ni Alissa bago magsimula ang usapan. */
  tip: string;
  lines: Line[];
};

export const USAPAN: Usapan[] = [
  {
    id: "trabaho",
    grupo: "trabaho",
    title: "Unang araw sa trabaho",
    icon: "仕",
    desc: "Magpakilala sa iyong amo sa unang araw.",
    kausap: "Amo",
    tip: "Mahalaga ang unang impression sa Japan. Yumuko nang kaunti habang sinasabi mo ang 「よろしく おねがいします」. Kaya mo 'yan!",
    lines: [
      { who: "kausap", jp: "おはようございます。あたらしい ひとですね。", romaji: "Ohayou gozaimasu. Atarashii hito desu ne.", tl: "Magandang umaga. Ikaw ang bago, 'no?" },
      { who: "ikaw", jp: "はい。はじめまして、マリアです。", romaji: "Hai. Hajimemashite, Maria desu.", tl: "Opo. Ikinagagalak ko kayong makilala, ako po si Maria.", alt: ["はい初めましてマリアです"] },
      { who: "kausap", jp: "どこから きましたか。", romaji: "Doko kara kimashita ka?", tl: "Saan ka nanggaling?" },
      { who: "ikaw", jp: "フィリピンから きました。", romaji: "Firipin kara kimashita.", tl: "Galing po ako sa Pilipinas.", alt: ["フィリピンから来ました"] },
      { who: "kausap", jp: "そうですか。わからない ことは きいて くださいね。", romaji: "Sou desu ka. Wakaranai koto wa kiite kudasai ne.", tl: "Ganoon ba. Kung may hindi ka maintindihan, magtanong ka lang ha." },
      { who: "ikaw", jp: "はい、ありがとうございます。よろしく おねがいします。", romaji: "Hai, arigatou gozaimasu. Yoroshiku onegaishimasu.", tl: "Opo, salamat po. Umaasa po ako sa inyong gabay.", alt: ["はいありがとうございますよろしくお願いします"] },
    ],
  },
  {
    id: "konbini",
    grupo: "araw-araw",
    title: "Sa konbini",
    icon: "店",
    desc: "Bumili ng onigiri sa convenience store.",
    kausap: "Staff",
    tip: "Halos laging itatanong ng staff kung iinitin ang pagkain (あたためますか) at kung kailangan mo ng supot. Kabisaduhin natin ang sagot!",
    lines: [
      { who: "kausap", jp: "いらっしゃいませ。", romaji: "Irasshaimase.", tl: "Maligayang pagdating po!" },
      { who: "ikaw", jp: "すみません。この おにぎりを ください。", romaji: "Sumimasen. Kono onigiri o kudasai.", tl: "Excuse me po. Ito pong onigiri ang bibilhin ko.", alt: ["すみませんこのおにぎりを下さい", "すいませんこのおにぎりをください"] },
      { who: "kausap", jp: "あたためますか。", romaji: "Atatamemasu ka?", tl: "Iinitin ko po ba?" },
      { who: "ikaw", jp: "はい、おねがいします。", romaji: "Hai, onegaishimasu.", tl: "Opo, pakiusap.", alt: ["はいお願いします"] },
      { who: "kausap", jp: "ふくろは いりますか。", romaji: "Fukuro wa irimasu ka?", tl: "Kailangan n'yo po ba ng supot?" },
      { who: "ikaw", jp: "いいえ、だいじょうぶです。", romaji: "Iie, daijoubu desu.", tl: "Hindi na po, okay lang.", alt: ["いいえ大丈夫です"] },
      { who: "kausap", jp: "ひゃくごじゅう えんです。", romaji: "Hyaku gojuu en desu.", tl: "150 yen po." },
      { who: "ikaw", jp: "はい。ありがとうございます。", romaji: "Hai. Arigatou gozaimasu.", tl: "Heto po. Salamat po." },
    ],
  },
  {
    id: "caregiving",
    grupo: "trabaho",
    title: "Sa caregiving",
    icon: "介",
    desc: "Kausapin nang magalang ang matandang pasyente.",
    kausap: "Tanaka-san",
    tip: "Magsalita nang mabagal at malinaw sa mga matatanda. Lagi mong idugtong ang 「さん」 sa pangalan nila bilang paggalang.",
    lines: [
      { who: "ikaw", jp: "たなかさん、おはようございます。", romaji: "Tanaka-san, ohayou gozaimasu.", tl: "Magandang umaga po, Tanaka-san.", alt: ["田中さんおはようございます"] },
      { who: "kausap", jp: "ああ、おはよう。", romaji: "Aa, ohayou.", tl: "Ah, magandang umaga." },
      { who: "ikaw", jp: "きょうは げんきですか。", romaji: "Kyou wa genki desu ka?", tl: "Kumusta po kayo ngayon?", alt: ["今日は元気ですか"] },
      { who: "kausap", jp: "すこし さむいね。", romaji: "Sukoshi samui ne.", tl: "Medyo malamig, ano." },
      { who: "ikaw", jp: "じゃあ、もうふを もってきますね。", romaji: "Jaa, moufu o motte kimasu ne.", tl: "Sige po, kukuha ako ng kumot.", alt: ["じゃあ毛布を持ってきますね"] },
      { who: "kausap", jp: "ありがとう。やさしいね。", romaji: "Arigatou. Yasashii ne.", tl: "Salamat. Ang bait mo naman." },
      { who: "ikaw", jp: "ごはんの じかんです。いっしょに いきましょう。", romaji: "Gohan no jikan desu. Issho ni ikimashou.", tl: "Oras na po ng kain. Sabay na po tayong pumunta.", alt: ["ご飯の時間です一緒に行きましょう"] },
      { who: "kausap", jp: "はい。ゆっくり おねがいね。", romaji: "Hai. Yukkuri onegai ne.", tl: "Sige. Dahan-dahan lang ha." },
      { who: "ikaw", jp: "だいじょうぶです。ゆっくり あるきましょう。", romaji: "Daijoubu desu. Yukkuri arukimashou.", tl: "Okay lang po. Dahan-dahan po tayong maglakad.", alt: ["大丈夫ですゆっくり歩きましょう"] },
    ],
  },
  {
    id: "ospital",
    grupo: "kalusugan",
    title: "Sa ospital",
    icon: "病",
    desc: "Sabihin sa doktor kung ano ang nararamdaman mo.",
    kausap: "Doktor",
    tip: "Dalhin lagi ang health insurance card mo (ほけんしょう) kapag magpapatingin. Sabihin nang malinaw kung saan masakit at kailan pa.",
    lines: [
      { who: "kausap", jp: "どう しましたか。", romaji: "Dou shimashita ka?", tl: "Ano po ang nararamdaman ninyo?" },
      { who: "ikaw", jp: "あたまが いたいです。", romaji: "Atama ga itai desu.", tl: "Masakit po ang ulo ko.", alt: ["頭が痛いです"] },
      { who: "kausap", jp: "いつからですか。", romaji: "Itsu kara desu ka?", tl: "Kailan pa po?" },
      { who: "ikaw", jp: "きのうからです。", romaji: "Kinou kara desu.", tl: "Kahapon pa po.", alt: ["昨日からです"] },
      { who: "kausap", jp: "ねつは ありますか。", romaji: "Netsu wa arimasu ka?", tl: "May lagnat po ba kayo?" },
      { who: "ikaw", jp: "はい、すこし あります。", romaji: "Hai, sukoshi arimasu.", tl: "Opo, kaunti po.", alt: ["はい少しあります"] },
      { who: "kausap", jp: "くすりを だします。いちにち さんかい のんで ください。", romaji: "Kusuri o dashimasu. Ichinichi sankai nonde kudasai.", tl: "Bibigyan ko kayo ng gamot. Inumin ito nang tatlong beses sa isang araw." },
      { who: "ikaw", jp: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatou gozaimasu.", tl: "Naintindihan ko po. Salamat po.", alt: ["分かりましたありがとうございます"] },
    ],
  },
  {
    id: "tren",
    grupo: "araw-araw",
    title: "Sa tren",
    icon: "駅",
    desc: "Magtanong sa istasyon kung paano pumunta sa Shinjuku.",
    kausap: "Staff ng istasyon",
    tip: "May sariling kulay ang bawat linya ng tren sa Japan. Tandaan ang kulay at ang numero ng platform (〜ばんせん) para hindi maligaw.",
    lines: [
      { who: "ikaw", jp: "すみません。しんじゅくに いきたいです。", romaji: "Sumimasen. Shinjuku ni ikitai desu.", tl: "Excuse me po. Gusto ko pong pumunta sa Shinjuku.", alt: ["すみません新宿に行きたいです"] },
      { who: "kausap", jp: "しんじゅくですね。あの きいろい でんしゃに のって ください。", romaji: "Shinjuku desu ne. Ano kiiroi densha ni notte kudasai.", tl: "Shinjuku po. Sumakay kayo sa dilaw na tren na iyon." },
      { who: "ikaw", jp: "なんばんせんですか。", romaji: "Nanbansen desu ka?", tl: "Anong platform po?", alt: ["何番線ですか"] },
      { who: "kausap", jp: "さんばんせんです。", romaji: "Sanbansen desu.", tl: "Platform 3 po." },
      { who: "ikaw", jp: "なんぷん ぐらい かかりますか。", romaji: "Nanpun gurai kakarimasu ka?", tl: "Mga ilang minuto po ang biyahe?", alt: ["何分ぐらいかかりますか", "何分くらいかかりますか"] },
      { who: "kausap", jp: "にじゅっぷん ぐらいです。", romaji: "Nijuppun gurai desu.", tl: "Mga 20 minuto po." },
      { who: "ikaw", jp: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatou gozaimasu.", tl: "Naintindihan ko po. Salamat po.", alt: ["分かりましたありがとうございます"] },
    ],
  },
  {
    id: "city-hall",
    grupo: "opisina",
    title: "Sa city hall",
    icon: "役",
    desc: "Iparehistro ang address mo sa kuyakusho.",
    kausap: "Staff ng city hall",
    tip: "Kailangan mong iparehistro ang address mo sa city hall sa loob ng 14 na araw pagkalipat mo. Dalhin ang residence card mo!",
    lines: [
      { who: "kausap", jp: "つぎの かた、どうぞ。", romaji: "Tsugi no kata, douzo.", tl: "Susunod po, lumapit na kayo." },
      { who: "ikaw", jp: "すみません。じゅうしょの とうろくを したいです。", romaji: "Sumimasen. Juusho no touroku o shitai desu.", tl: "Excuse me po. Gusto ko pong iparehistro ang address ko.", alt: ["すみません住所の登録をしたいです"] },
      { who: "kausap", jp: "ざいりゅうカードは ありますか。", romaji: "Zairyuu kaado wa arimasu ka?", tl: "May residence card po ba kayo?" },
      { who: "ikaw", jp: "はい、これです。", romaji: "Hai, kore desu.", tl: "Opo, heto po." },
      { who: "kausap", jp: "この かみに なまえと じゅうしょを かいて ください。", romaji: "Kono kami ni namae to juusho o kaite kudasai.", tl: "Pakisulat po ang pangalan at address ninyo sa papel na ito." },
      { who: "ikaw", jp: "ローマじで いいですか。", romaji: "Rooma-ji de ii desu ka?", tl: "Puwede po bang naka-romaji?", alt: ["ローマ字でいいですか"] },
      { who: "kausap", jp: "はい、だいじょうぶです。", romaji: "Hai, daijoubu desu.", tl: "Opo, puwede po." },
      { who: "ikaw", jp: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatou gozaimasu.", tl: "Sige po. Salamat po.", alt: ["分かりましたありがとうございます"] },
    ],
  },
  {
    id: "bangko",
    grupo: "opisina",
    title: "Sa bangko",
    icon: "銀",
    desc: "Magbukas ng bank account para sa sahod mo.",
    kausap: "Staff ng bangko",
    tip: "Maraming bangko sa Japan ang humihingi ng hanko (personal na pantatak). Kung wala ka pa, itanong kung puwede na ang pirma.",
    lines: [
      { who: "kausap", jp: "いらっしゃいませ。きょうは どう されましたか。", romaji: "Irasshaimase. Kyou wa dou saremashita ka?", tl: "Maligayang pagdating po. Ano po ang maipaglilingkod namin ngayon?" },
      { who: "ikaw", jp: "こうざを つくりたいです。", romaji: "Kouza o tsukuritai desu.", tl: "Gusto ko pong magbukas ng account.", alt: ["口座を作りたいです"] },
      { who: "kausap", jp: "ざいりゅうカードと はんこは ありますか。", romaji: "Zairyuu kaado to hanko wa arimasu ka?", tl: "May residence card at hanko (personal na pantatak) po ba kayo?" },
      { who: "ikaw", jp: "はんこは ありません。サインで いいですか。", romaji: "Hanko wa arimasen. Sain de ii desu ka?", tl: "Wala po akong hanko. Puwede po bang pirma na lang?", alt: ["判子はありませんサインでいいですか"] },
      { who: "kausap", jp: "はい、いいですよ。こちらに かいて ください。", romaji: "Hai, ii desu yo. Kochira ni kaite kudasai.", tl: "Opo, puwede. Pakisulat po rito." },
      { who: "ikaw", jp: "キャッシュカードは いつ できますか。", romaji: "Kyasshu kaado wa itsu dekimasu ka?", tl: "Kailan po magiging handa ang ATM card?", alt: ["キャッシュカードはいつ出来ますか"] },
      { who: "kausap", jp: "いっしゅうかん ぐらいで うちに とどきます。", romaji: "Isshuukan gurai de uchi ni todokimasu.", tl: "Darating po ito sa bahay ninyo sa loob ng mga isang linggo." },
      { who: "ikaw", jp: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatou gozaimasu.", tl: "Sige po. Salamat po.", alt: ["分かりましたありがとうございます"] },
    ],
  },
  {
    id: "apartment",
    grupo: "opisina",
    title: "Paghahanap ng apartment",
    icon: "家",
    desc: "Makipag-usap sa real estate agent (fudousanya).",
    kausap: "Agent",
    tip: "Bukod sa buwanang upa (やちん), itanong din kung may shikikin (deposit) at reikin (regalong bayad sa may-ari).",
    lines: [
      { who: "kausap", jp: "いらっしゃいませ。どんな へやを さがして いますか。", romaji: "Irasshaimase. Donna heya o sagashite imasu ka?", tl: "Maligayang pagdating po. Anong klaseng kuwarto po ang hinahanap ninyo?" },
      { who: "ikaw", jp: "えきの ちかくの アパートを さがして います。", romaji: "Eki no chikaku no apaato o sagashite imasu.", tl: "Naghahanap po ako ng apartment na malapit sa istasyon.", alt: ["駅の近くのアパートを探しています"] },
      { who: "kausap", jp: "やちんは いくらぐらいが いいですか。", romaji: "Yachin wa ikura gurai ga ii desu ka?", tl: "Magkano po ang gusto ninyong upa?" },
      { who: "ikaw", jp: "ごまんえんぐらいが いいです。", romaji: "Goman-en gurai ga ii desu.", tl: "Mga 50,000 yen po sana.", alt: ["5万円ぐらいがいいです", "5万円くらいがいいです", "50000円ぐらいがいいです"] },
      { who: "kausap", jp: "この へやは どうですか。えきから あるいて ごふんです。", romaji: "Kono heya wa dou desu ka? Eki kara aruite go-fun desu.", tl: "Paano po itong kuwarto? Limang minutong lakad lang mula sa istasyon." },
      { who: "ikaw", jp: "いいですね。へやを みても いいですか。", romaji: "Ii desu ne. Heya o mite mo ii desu ka?", tl: "Maganda po. Puwede ko po bang tingnan ang kuwarto?", alt: ["いいですね部屋を見てもいいですか"] },
      { who: "kausap", jp: "はい。あした いっしょに いきましょう。", romaji: "Hai. Ashita issho ni ikimashou.", tl: "Sige po. Sabay po tayong pumunta bukas." },
      { who: "ikaw", jp: "はい、おねがいします。", romaji: "Hai, onegaishimasu.", tl: "Sige po, salamat.", alt: ["はいお願いします"] },
    ],
  },
  {
    id: "restawran",
    grupo: "araw-araw",
    title: "Sa restawran",
    icon: "食",
    desc: "Umorder ng ramen at magbayad.",
    kausap: "Waiter",
    tip: "Walang tip sa Japan, kaya huwag nang mag-iwan ng sukli. Sabihin na lang ang 「ごちそうさまでした」 bilang pasasalamat.",
    lines: [
      { who: "kausap", jp: "いらっしゃいませ。なんめいさまですか。", romaji: "Irasshaimase. Nanmei-sama desu ka?", tl: "Maligayang pagdating po. Ilan po kayo?" },
      { who: "ikaw", jp: "ふたりです。", romaji: "Futari desu.", tl: "Dalawa po kami.", alt: ["二人です", "2人です"] },
      { who: "kausap", jp: "こちらへ どうぞ。ごちゅうもんは おきまりですか。", romaji: "Kochira e douzo. Gochuumon wa okimari desu ka?", tl: "Dito po kayo. Handa na po ba kayong umorder?" },
      { who: "ikaw", jp: "ラーメンを ふたつ ください。", romaji: "Raamen o futatsu kudasai.", tl: "Dalawang ramen po.", alt: ["ラーメンを二つください", "ラーメンを2つください"] },
      { who: "kausap", jp: "おのみものは いかがですか。", romaji: "Onomimono wa ikaga desu ka?", tl: "Gusto po ba ninyo ng inumin?" },
      { who: "ikaw", jp: "おみずを ください。", romaji: "Omizu o kudasai.", tl: "Tubig na lang po.", alt: ["お水をください"] },
      { who: "kausap", jp: "かしこまりました。", romaji: "Kashikomarimashita.", tl: "Masusunod po." },
      { who: "ikaw", jp: "すみません。おかいけい おねがいします。", romaji: "Sumimasen. Okaikei onegaishimasu.", tl: "Excuse me po. Bill na po.", alt: ["すみませんお会計お願いします"] },
      { who: "kausap", jp: "せんにひゃく えんです。", romaji: "Sen nihyaku en desu.", tl: "1,200 yen po." },
      { who: "ikaw", jp: "ごちそうさまでした。", romaji: "Gochisousama deshita.", tl: "Salamat po sa masarap na pagkain.", alt: ["ご馳走様でした", "ごちそう様でした"] },
    ],
  },
];
