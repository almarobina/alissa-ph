"use client";

import Link from "next/link";
import { useState } from "react";
import { kanaList, TITLE, type Script } from "@/data/kana";
import { useKnown } from "@/lib/useKnown";
import KanaChart from "./KanaChart";
import Flashcards from "./Flashcards";
import Quiz from "./Quiz";

const TABS = [
  { id: "chart", label: "Chart" },
  { id: "flash", label: "Flashcards" },
  { id: "quiz", label: "Quiz" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Lesson({ script }: { script: Script }) {
  const [tab, setTab] = useState<Tab>("chart");
  const { known, mark } = useKnown(script);
  const total = kanaList(script).length;
  const first = script === "hiragana" ? "あ" : "ア";

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-8">
      <Link href="/" className="text-sm font-bold text-ai hover:underline">← Lahat ng aralin</Link>

      <header className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 -rotate-3 place-items-center rounded-xl bg-shu font-jp text-3xl text-white shadow-[0_3px_0_#a82d1b]">
            {first}
          </div>
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{TITLE[script]} Aralin</h1>
            <p className="text-sm text-mute">{total} na pangunahing letra, may tunog at quiz</p>
          </div>
        </div>
        <div className="w-full max-w-[280px]">
          <b className="text-sm">{known.size} / {total} kabisado</b>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-line">
            <div className="h-full bg-ok transition-all" style={{ width: `${(known.size / total) * 100}%` }} />
          </div>
        </div>
      </header>

      <nav className="mt-5 flex gap-1 overflow-x-auto border-b-2 border-line">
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

      <section className="py-6">
        {tab === "chart" && <KanaChart script={script} known={known} />}
        {tab === "flash" && <Flashcards script={script} known={known} mark={mark} />}
        {tab === "quiz" && <Quiz script={script} mark={mark} />}
      </section>
    </main>
  );
}
