# Alissa PH

*Matuto ng wika bago umalis.* Ang pangalan ay galing sa "alis sa PH": para sa mga Pinoy na papuntang abroad.

Web app para matuto ng Japanese (at Korean sa susunod), may paliwanag sa Tagalog. Gawa sa **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**.

## Laman

- **Si Alissa**: ang mascot at gabay ng app (flight attendant na may pakpak). Siya ang bumabati sa home page,
  nagbibigay ng payo bago ang bawat usapan, at nagsasabi ng "Tama!" o "Subukan ulit".
- **Hiragana** at **Katakana**: tig-46 na letra
- **Chart**: pindutin para marinig ang tunog at makita ang halimbawang salita
- **Flashcards**: pumili ng hanay, baliktarin ang card, markahan kung "Alam ko na"
- **Quiz**: 10 tanong, Kana → Romaji o Romaji → Kana
- **Progress**: naka-save sa browser (localStorage), hiwalay para sa Hiragana at Katakana
- **Bokabularyo** (`/japanese/bokabularyo`): 125 na salitang N5 sa 10 paksa (pagbati, numero, oras, pamilya,
  pagkain, katawan, trabaho, lugar, pandiwa, pang-uri). May Listahan na may 🔊, Flashcards, at 🎤 Magsalita
  (10 salita bawat round, 2 XP bawat tama, +5 kapag perpekto).
- **Grammar** (`/japanese/grammar`): 11 aralin na Tagalog ang paliwanag (です, の, これ/ここ, ます, ました,
  を・に・で, い/な-adjective, あります/います, 〜たい, 〜てください, 〜てもいいですか). Bawat isa ay may
  pattern, halimbawang may 🔊, payo ni Alissa, at 5-tanong na quiz (pasado sa 4/5; 2 XP bawat tama, +5 kapag perpekto).
- **Itsura**: dark navy na theme na para sa phone. May top bar (Alissa PH + login) at bottom nav
  (Home, Usapan, ✈️ Alis Na! para sa Mock Test, Ranking, Profile). Sa desktop, nasa top bar ang menu.
  Sa home, may progress bar ang bawat card at may "Korean · Malapit na" na tab.
- **Profile** (`/profile`): login/logout at progress sa Hiragana, Katakana, Bokabularyo, Grammar at Mock Test.
- **Mock Test** (`/japanese/mock-test`): 20-tanong na ensayo na parang JFT-Basic / JLPT N5, 20 minuto.
  Apat na bahagi (Moji at Bokabularyo, Usapan at Pahayag, Pakikinig gamit ang 🔊, Pagbasa ng karatula/memo/menu),
  5 tanong bawat isa na random mula sa 40. Walang sagot na ipinapakita hangga't hindi tapos; pagkatapos, iskor bawat
  bahagi at paliwanag sa bawat tanong. Pasado sa 80% (16/20). 2 XP bawat tama, +10 kapag pasado.
- **Usapan** (conversation practice): 9 scripted na usapan para sa mga papuntang Japan
  (unang araw sa trabaho, konbini, caregiving, ospital, tren, city hall, bangko,
  paghahanap ng apartment, restawran). Naka-grupo sila sa **Trabaho**, **Pang-araw-araw**,
  **Opisina at serbisyo** at **Kalusugan**. Binabasa ng app ang linya ng kausap,
  tapos ikaw ang magsasalita. Pinapakinggan ka gamit ang SpeechRecognition (`ja-JP`) at
  "Tama! 🎉" kapag 70% o higit pa ang pagkakahawig. May "Laktawan" kung ayaw gumana ng mic.
  Sa Chrome/Edge lang gumagana ang voice; sa ibang browser (hal. Firefox) may button na lang.
- **Leaderboard** (`/leaderboard`): Google login gamit ang Supabase, may palayaw, lingguhan (reset tuwing Lunes)
  at all-time na ranking. XP: 10 bawat linyang "Tama!" sa Usapan gamit ang mic, +20 kapag perpekto,
  2 bawat salita sa Bokabularyo (+5 kapag perpekto ang round), 2 bawat tama sa Grammar quiz (+5),
  2 bawat tama sa Mock Test (+10 kapag pasado), 1 bawat tamang sagot sa Quiz. Hanggang 500 XP bawat araw (binabantayan ng database).
- **Tunog**: Web Speech API (`ja-JP`), libre at walang API key

## Tungkol sa voice practice

- Kailangan ng **Chrome** (o Edge) at internet, dahil ang speech recognition ng Chrome ay pinoproseso online.
- I-allow ang mikropono kapag nagtanong ang browser.
- Gumagana lang ang mic sa `localhost` o sa `https://` na site (hal. Vercel).

## I-setup ang leaderboard (Supabase)

Gagana ang app kahit wala ito; nakatago lang ang login at leaderboard.

1. Gumawa ng libreng project sa [supabase.com](https://supabase.com).
2. **Database:** sa Supabase, buksan ang **SQL Editor → New query**, i-paste ang laman ng
   [`supabase/schema.sql`](supabase/schema.sql), tapos **Run**.
3. **Google login:**
   1. Sa [Google Cloud Console](https://console.cloud.google.com/apis/credentials), gumawa ng
      **OAuth client ID** (type: Web application).
   2. Sa *Authorized redirect URIs*, ilagay ang `https://<project-mo>.supabase.co/auth/v1/callback`.
   3. Sa Supabase: **Authentication → Sign In / Providers → Google**, i-enable at i-paste ang Client ID at Secret.
4. **Mga URL:** sa Supabase **Authentication → URL Configuration**:
   - *Site URL*: ang live site mo (hal. `https://alissa-ph.vercel.app`)
   - *Redirect URLs*: idagdag ang `http://localhost:3000/**` at `https://alissa-ph.vercel.app/**`
5. **Keys:** kopyahin ang `.env.example` bilang `.env.local` at ilagay ang Project URL at anon/publishable key
   (Supabase: **Project Settings → API**). Sa Vercel, ilagay din ang dalawang ito sa
   **Settings → Environment Variables**.

Ang anon key ay ligtas ilagay sa browser; ang database ay binabantayan ng Row Level Security
at ng `add_xp()` function. Huwag kailanman ilagay ang **service_role** key sa app.

## Patakbuhin

Kailangan ang Node.js 18.18 o mas bago (mas maganda kung 20+).

```bash
npm install
npm run dev
```

Buksan ang http://localhost:3000

## I-deploy (libre)

1. I-push sa GitHub.
2. Pumunta sa vercel.com, i-import ang repo, tapos pindutin ang **Deploy**.

## Ayos ng files

```
app/
  layout.tsx          fonts at metadata
  page.tsx            home: pili ng aralin
  japanese/
    [script]/page.tsx /japanese/hiragana at /japanese/katakana
    bokabularyo/page.tsx /japanese/bokabularyo
    grammar/page.tsx  /japanese/grammar
    mock-test/page.tsx /japanese/mock-test
    usapan/page.tsx   /japanese/usapan (conversation practice)
  profile/page.tsx    /profile (login at progress)
  leaderboard/page.tsx /leaderboard (para sa lahat ng wika)
  (sa susunod: korean/hangul, korean/usapan)
components/
  Lesson.tsx          tabs + progress bar
  KanaChart.tsx       chart
  Flashcards.tsx      flashcards
  Quiz.tsx            quiz
  RowPicker.tsx       pagpili ng hanay
  Bokabularyo.tsx     mga paksa, Listahan at Flashcards
  Grammar.tsx         listahan ng aralin, aralin at quiz
  MockTest.tsx        mock test: intro, timer, resulta at pagsusuri
  SalitaPractice.tsx  🎤 pagsasabi ng salita gamit ang mic + XP
  UsapanList.tsx      listahan ng mga usapan
  UsapanPractice.tsx  chat-style na practice screen (mic, tama/mali, laktawan)
  AppShell.tsx        top bar, bottom nav at palayaw prompt (nasa layout)
  CardProgress.tsx    progress bar sa home cards
  Profile.tsx         profile page
  icons.tsx           mga SVG icon (walang package)
  AuthProvider.tsx    login (Google), palayaw at pagdagdag ng XP
  AccountBar.tsx      login button sa top bar at form ng palayaw
  Leaderboard.tsx     lingguhan at all-time na ranking
  Alissa.tsx          mascot: AlissaAvatar, AlissaFull at AlissaSays (speech bubble)
data/kana.ts          lahat ng letra at halimbawang salita
data/grammar.ts       11 aralin: paliwanag, halimbawa at quiz
data/mocktest.ts      40 tanong sa 4 na bahagi (SEKSYON) para sa mock test
data/bokabularyo.ts   10 paksa ng salitang N5 (kana, kanji, romaji, Tagalog)
data/usapan.ts        mga grupo (GRUPO) at mga usapan: kana, romaji, Tagalog (at kanji na alternatibo)
lib/progress.ts       pagbasa ng progress mula sa localStorage (home at profile)
lib/speak.ts          text-to-speech (may onEnd callback para sa usapan)
lib/useSpeechRecognition.ts  pakikinig sa mic (SpeechRecognition, ja-JP)
lib/match.ts          pagkumpara ng narinig sa tamang sagot (kanji → kana, 70% pasado)
lib/supabase.ts       Supabase client (galing sa .env.local)
supabase/schema.sql   database: profiles, xp_events, add_xp(), leaderboard()
public/alissa/        larawan ni Alissa (buo at mukha lang)
lib/useKnown.ts       progress sa localStorage
```

## Puwedeng idagdag sa susunod

- Dakuten (が, ざ, だ, ば, ぱ) at combo (きゃ, しゅ)
- Mas maraming usapan (post office, botika, dentista, pakikipag-usap sa kapitbahay)
- N5 Kanji
- I-save din sa cloud ang "kabisado" na progress (nasa localStorage pa ngayon)
