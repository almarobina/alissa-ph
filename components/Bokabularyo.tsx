"use client";

import Link from "next/link";
import { useState } from "react";
import { PAKSA, type Paksa } from "@/data/bokabularyo";
import { shuffle } from "@/data/kana";
import { say } from "@/lib/speak";
import { useKnown } from "@/lib/useKnown";
import AccountBar from "./AccountBar";
import { AlissaSays } from "./Alissa";
import SalitaPractice from "./SalitaPractice";

const TABS = [
  { id: "listahan", label: "Listahan" },
  { id: "flash", label: "Flashcards" },
  { id: "salita", label: "🎤 Magsalita" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Bokabularyo() {
  const [selected, setSelected] = useState<string | null>(null);
  const { known, mark } = useKnown("salita");
  const paksa = PAKSA.find((p) => p.id === selected);
  const total = PAKSA.reduce((n, p) => n + p.words.length, 0);

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {paksa ? (
          <button onClick={() => setSelected(null)} className="min-h-10 text-sm font-bold text-ai hover:underline">
            ← Lahat ng paksa
          </button>
        ) : (
          <Link href="/" className="text-sm font-bold text-ai hover:underline">← Lahat ng aralin</Link>
        )}
        {!paksa && <AccountBar />}
      </div>

      {paksa ? (
        <PaksaView key={paksa.id} paksa={paksa} known={known} onSaid={(jp) => mark(jp, true)} />
      ) : (
        <>
          <header className="mt-3 flex items-center gap-3">
            <div className="grid h-14 w-14 -rotate-3 place-items-center rounded-xl bg-shu font-jp text-3xl text-white shadow-[0_3px_0_#a82d1b]">
              語
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Bokabularyo</h1>
              <p className="text-sm text-mute">
                {total} na salitang N5 · {known.size} na ang nasabi mo nang tama
              </p>
            </div>
          </header>

          <AlissaSays className="mt-5">
            Pumili ng paksa. Pakinggan muna sa <b>Listahan</b>, kabisaduhin sa <b>Flashcards</b>, tapos subukan sa{" "}
            <b>🎤 Magsalita</b>. May XP ka roon para sa leaderboard!
          </AlissaSays>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {PAKSA.map((p) => {
              const said = p.words.filter((w) => known.has(w.jp)).length;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-ai"
                >
                  <span className="font-jp text-4xl leading-none text-shu">{p.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{p.title}</span>
                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-line">
                      <span className="block h-full bg-ok" style={{ width: `${(said / p.words.length) * 100}%` }} />
                    </span>
                    <span className="mt-1 block text-xs text-mute">
                      {said} / {p.words.length} nasabi
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}

function PaksaView({ paksa, known, onSaid }: { paksa: Paksa; known: Set<string>; onSaid: (jp: string) => void }) {
  const [tab, setTab] = useState<Tab>("listahan");
  const said = paksa.words.filter((w) => known.has(w.jp)).length;

  return (
    <div className="mt-3">
      <header className="flex items-center gap-3">
        <span className="font-jp text-5xl leading-none text-shu">{paksa.icon}</span>
        <div>
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{paksa.title}</h1>
          <p className="text-sm text-mute">{paksa.desc}</p>
        </div>
      </header>
      <p className="mt-2 text-sm">
        <b>
          {said} / {paksa.words.length}
        </b>{" "}
        na salita ang nasabi mo na nang tama
      </p>

      <nav className="mt-4 flex gap-1 overflow-x-auto border-b-2 border-line">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-0.5 min-h-11 flex-none border-b-[3px] px-4 font-bold ${
              tab === t.id ? "border-shu text-ink" : "border-transparent text-mute"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <section className="py-5">
        {tab === "listahan" && <Listahan paksa={paksa} known={known} />}
        {tab === "flash" && <Flash paksa={paksa} />}
        {tab === "salita" && <SalitaPractice paksa={paksa} onSaid={onSaid} />}
      </section>
    </div>
  );
}

function Listahan({ paksa, known }: { paksa: Paksa; known: Set<string> }) {
  return (
    <ul className="overflow-hidden rounded-2xl border border-line bg-card">
      {paksa.words.map((w) => (
        <li key={w.jp} className="flex items-center gap-3 border-t border-line px-4 py-3 first:border-t-0">
          <button
            onClick={() => say(w.jp)}
            aria-label={`Pakinggan: ${w.romaji}`}
            className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line hover:border-ai"
          >
            🔊
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-jp text-xl">{w.jp}</span>
              {w.kanji && <span className="font-jp text-mute">{w.kanji}</span>}
              <span className="text-sm italic text-mute">{w.romaji}</span>
            </div>
            <div className="text-sm">{w.tl}</div>
          </div>
          {known.has(w.jp) && (
            <span className="flex-none text-sm font-bold text-ok" title="Nasabi mo na nang tama">
              ✓
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Flash({ paksa }: { paksa: Paksa }) {
  const [deck, setDeck] = useState(paksa.words);
  const [cur, setCur] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = deck[cur];

  const go = (d: number) => {
    setFlipped(false);
    setCur((c) => (c + d + deck.length) % deck.length);
  };

  return (
    <div>
      <p className="mb-4 text-center text-mute">Pindutin ang card para makita ang kahulugan.</p>
      <div className="perspective mx-auto max-w-[420px]">
        <button
          onClick={() => {
            setFlipped((f) => !f);
            if (!flipped) say(card.jp);
          }}
          aria-label="Baliktarin ang card"
          className={`flipcard relative block aspect-[4/3] w-full ${flipped ? "flipped" : ""}`}
        >
          <div className="face absolute inset-0 grid place-content-center gap-1 rounded-2xl border border-line bg-card p-4 shadow-lg">
            <span className="font-jp text-[clamp(36px,10vw,60px)] leading-tight">{card.jp}</span>
            {card.kanji && <span className="font-jp text-2xl text-mute">{card.kanji}</span>}
          </div>
          <div className="face face-back absolute inset-0 grid place-content-center gap-1 rounded-2xl border border-t-[6px] border-line border-t-shu bg-card p-4 text-center shadow-lg">
            <span className="text-2xl font-bold">{card.tl}</span>
            <span className="text-xl italic text-shu">{card.romaji}</span>
          </div>
        </button>
      </div>

      <p className="my-3 text-center text-mute">
        Card {cur + 1} sa {deck.length}
      </p>

      <div className="flex flex-wrap justify-center gap-2.5">
        <button onClick={() => go(-1)} className="min-h-12 rounded-xl border border-line bg-card px-4 font-bold">
          ←
        </button>
        <button onClick={() => say(card.jp)} className="min-h-12 rounded-xl border border-line bg-card px-4 font-bold">
          🔊 Pakinggan
        </button>
        <button
          onClick={() => {
            setDeck(shuffle(paksa.words));
            setCur(0);
            setFlipped(false);
          }}
          className="min-h-12 rounded-xl border border-line bg-card px-4 font-bold"
        >
          🔀 Ihalo
        </button>
        <button onClick={() => go(1)} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
          Susunod →
        </button>
      </div>
    </div>
  );
}
