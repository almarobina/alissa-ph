import Link from "next/link";
import { AlissaFull, AlissaSays, MASCOT } from "@/components/Alissa";
import AccountBar from "@/components/AccountBar";

const lessons = [
  { href: "/japanese/hiragana", kana: "あ", title: "Hiragana", desc: "Ang pangunahing letra ng Japanese. Dito ka magsimula." },
  { href: "/japanese/katakana", kana: "ア", title: "Katakana", desc: "Para sa mga hiram na salita tulad ng コーヒー (kape) at テレビ (TV)." },
  { href: "/japanese/bokabularyo", kana: "語", title: "Bokabularyo", desc: "125 na salitang N5: pagbati, numero, trabaho, katawan at iba pa. Sabihin gamit ang mic!" },
  { href: "/japanese/grammar", kana: "文", title: "Grammar", desc: "11 maiikling aralin na Tagalog ang paliwanag: です, ます, mga particle, 〜てください at iba pa." },
  { href: "/japanese/usapan", kana: "話", title: "Usapan", desc: "Mag-ensayo magsalita: sa trabaho, konbini, ospital, tren, city hall at iba pa." },
  { href: "/japanese/mock-test", kana: "試", title: "Mock Test", desc: "20 tanong na parang JFT-Basic / N5: bokabularyo, usapan, pakikinig at pagbasa. May timer!" },
  { href: "/leaderboard", kana: "🏆", title: "Leaderboard", desc: "Ikumpara ang XP mo sa ibang kabayan. Sino ang pinakamagaling magsalita?" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-8">
      <AccountBar />
      <section className="mt-2 flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-6 sm:text-left">
        <AlissaFull size={200} className="h-44 w-44 flex-none sm:h-52 sm:w-52" />
        <div className="flex-1">
          <h1 className="text-4xl font-bold leading-tight">Alissa PH</h1>
          <p className="text-mute">Matuto ng wika bago umalis. Japanese, paliwanag sa Tagalog.</p>
          <AlissaSays className="mt-4">
            Kumusta, kabayan! 👋 Ako si <b>{MASCOT}</b>, ang gabay mo bago ka lumipad. Tuturuan kita ng mga letra at
            ng mga salitang kailangan mo pagdating sa Japan. Saan tayo magsisimula?
          </AlissaSays>
        </div>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {lessons.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-ai sm:odd:last:col-span-2"
          >
            <span className="font-jp text-7xl leading-none text-shu">{l.kana}</span>
            <h2 className="mt-3 text-2xl font-bold">{l.title}</h2>
            <p className="mt-1 text-mute">{l.desc}</p>
            <span className="mt-4 inline-block font-bold text-ai group-hover:underline">Simulan →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
