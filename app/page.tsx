import Link from "next/link";
import { AlissaFull, MASCOT } from "@/components/Alissa";
import CardProgress from "@/components/CardProgress";
import type { ProgressId } from "@/lib/progress";

type Card = {
  href: string;
  icon: string;
  title: string;
  desc: string;
  progress?: { id: ProgressId; label: string };
};

const LESSONS: Card[] = [
  { href: "/japanese/hiragana", icon: "あ", title: "Hiragana", desc: "Mga unang letra", progress: { id: "hiragana", label: "kabisado" } },
  { href: "/japanese/katakana", icon: "ア", title: "Katakana", desc: "Mga hiram na salita", progress: { id: "katakana", label: "kabisado" } },
  { href: "/japanese/bokabularyo", icon: "語", title: "Bokabularyo", desc: "125 salitang N5 + mic", progress: { id: "salita", label: "alam na" } },
  { href: "/japanese/grammar", icon: "文", title: "Grammar", desc: "Paliwanag sa Tagalog", progress: { id: "grammar", label: "naipasa" } },
  { href: "/japanese/usapan", icon: "話", title: "Usapan", desc: "Trabaho at byahe" },
  { href: "/japanese/mock-test", icon: "試", title: "Mock Test", desc: "JFT-Basic / N5 prep", progress: { id: "mock", label: "best" } },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-5 sm:px-8 sm:py-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-card to-[#0f1a31] shadow-xl shadow-black/30">
        <div className="h-1.5 bg-gradient-to-r from-shu via-[#ff9a5c] to-gold" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-shu/10 blur-3xl" aria-hidden />
        <div className="flex items-center gap-2 p-4 sm:gap-5 sm:p-6">
          <AlissaFull size={200} className="h-32 w-32 flex-none sm:h-44 sm:w-44" />
          <div className="relative min-w-0 flex-1">
            <div className="relative rounded-2xl rounded-tl-sm border border-line bg-bg/60 px-3.5 py-3 text-[15px] leading-relaxed sm:px-4 sm:text-base">
              <span
                className="absolute -left-2 top-3 h-3 w-3 rotate-45 border-b border-l border-line bg-bg/60"
                aria-hidden
              />
              Kumusta, kabayan! 👋
              <br />
              Ako si <b className="text-gold">{MASCOT}</b>, ang gabay mo bago ka lumipad. Tuturuan kita ng Japanese na
              kailangan mo abroad!
            </div>
          </div>
        </div>
        <p className="border-t border-line/70 px-4 py-3 text-sm text-mute sm:px-6">
          Matuto ng wika bago umalis. Paliwanag sa Tagalog, libre, at gumagana sa phone.
        </p>
      </section>

      {/* Pagpili ng wika */}
      <div className="mt-5 grid grid-cols-2 gap-1 rounded-2xl border border-line bg-card/70 p-1" role="tablist" aria-label="Wika">
        <span
          role="tab"
          aria-selected="true"
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-shu px-2 text-sm font-bold text-white shadow-lg shadow-shu/30 sm:text-base"
        >
          <span aria-hidden>🇯🇵</span> Japanese <span className="hidden font-normal opacity-80 min-[380px]:inline">(Nihongo)</span>
        </span>
        <span
          role="tab"
          aria-selected="false"
          aria-disabled="true"
          className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-1 text-sm text-mute sm:gap-2 sm:text-base"
        >
          <span aria-hidden>🇰🇷</span> Korean
          <span className="whitespace-nowrap rounded-full bg-gold/15 px-1.5 py-0.5 text-[9px] sm:px-2 sm:text-[10px] font-bold uppercase tracking-wide text-gold">
            Malapit na
          </span>
        </span>
      </div>

      {/* Mga aralin */}
      <h2 className="mt-7 text-xs font-bold uppercase tracking-widest text-mute">Mga aralin</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LESSONS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group flex flex-col rounded-2xl border border-line bg-card p-4 transition hover:-translate-y-0.5 hover:border-shu/60 hover:shadow-lg hover:shadow-shu/10 active:scale-[0.98]"
          >
            <span className="font-jp text-4xl leading-none text-gold">{l.icon}</span>
            <h3 className="mt-3 text-lg font-bold leading-tight">{l.title}</h3>
            <p className="mt-0.5 text-sm text-mute">{l.desc}</p>
            {l.progress ? <CardProgress id={l.progress.id} label={l.progress.label} /> : <div className="mt-3 h-5" aria-hidden />}
            <span className="mt-auto pt-2 text-sm font-bold text-shu">
              Simulan <span className="inline-block transition group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>

      <Link
        href="/leaderboard"
        className="group mt-3 flex items-center gap-4 rounded-2xl border border-line bg-gradient-to-r from-card to-gold/10 p-4 transition hover:border-gold/60"
      >
        <span className="text-4xl" aria-hidden>
          🏆
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-tight">Leaderboard</span>
          <span className="block text-sm text-mute">Ranking ng mga kabayan. Kumita ng XP sa bawat aralin!</span>
        </span>
        <span className="font-bold text-gold transition group-hover:translate-x-1">→</span>
      </Link>
    </main>
  );
}
