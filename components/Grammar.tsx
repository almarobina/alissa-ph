"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ARALIN, type Aralin } from "@/data/grammar";
import { shuffle } from "@/data/kana";
import { say } from "@/lib/speak";
import { useKnown } from "@/lib/useKnown";
import AccountBar from "./AccountBar";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";

/** Ilang tama para maipasa ang aralin. */
const PASA = 4;

export default function Grammar() {
  const [selected, setSelected] = useState<string | null>(null);
  const { known, mark } = useKnown("grammar");
  const idx = ARALIN.findIndex((a) => a.id === selected);
  const aralin = ARALIN[idx];

  const open = (id: string | null) => {
    setSelected(id);
    try {
      window.scrollTo({ top: 0 });
    } catch {
      /* lumang browser */
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {aralin ? (
          <button onClick={() => open(null)} className="min-h-10 text-sm font-bold text-ai hover:underline">
            ← Lahat ng aralin sa grammar
          </button>
        ) : (
          <Link href="/" className="text-sm font-bold text-ai hover:underline">← Lahat ng aralin</Link>
        )}
        {!aralin && <AccountBar />}
      </div>

      {aralin ? (
        <AralinView
          key={aralin.id}
          aralin={aralin}
          num={idx + 1}
          passed={known.has(aralin.id)}
          onPass={() => mark(aralin.id, true)}
          next={ARALIN[idx + 1]}
          onNext={() => open(ARALIN[idx + 1]?.id ?? null)}
        />
      ) : (
        <>
          <header className="mt-3 flex items-center gap-3">
            <div className="grid h-14 w-14 -rotate-3 place-items-center rounded-xl bg-shu font-jp text-3xl text-white shadow-[0_3px_0_#a82d1b]">
              文
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Grammar</h1>
              <p className="text-sm text-mute">
                {ARALIN.length} na aralin · {known.size} na ang naipasa mo
              </p>
            </div>
          </header>

          <AlissaSays className="mt-5">
            Isa-isa lang, kabayan! Basahin ang paliwanag, pakinggan ang mga halimbawa, tapos sagutin ang maikling quiz.
            Kapag {PASA} sa 5 ang tama mo, may ✓ na ang aralin.
          </AlissaSays>

          <ol className="mt-5 grid gap-2.5">
            {ARALIN.map((a, i) => (
              <li key={a.id}>
                <button
                  onClick={() => open(a.id)}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-ai"
                >
                  <span
                    className={`grid h-10 w-10 flex-none place-items-center rounded-full font-bold ${
                      known.has(a.id) ? "bg-ok text-white" : "border-2 border-line text-mute"
                    }`}
                  >
                    {known.has(a.id) ? "✓" : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{a.title}</span>
                    <span className="block text-sm text-mute">{a.sub}</span>
                  </span>
                  <span className="font-bold text-ai" aria-hidden>
                    →
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </main>
  );
}

function AralinView({
  aralin,
  num,
  passed,
  onPass,
  next,
  onNext,
}: {
  aralin: Aralin;
  num: number;
  passed: boolean;
  onPass: () => void;
  next?: Aralin;
  onNext: () => void;
}) {
  return (
    <article className="mt-3">
      <p className="text-sm font-bold text-shu">
        Aralin {num} {passed && <span className="text-ok">· ✓ Naipasa</span>}
      </p>
      <h1 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{aralin.title}</h1>

      <div className="mt-4 rounded-2xl border border-l-4 border-line border-l-shu bg-card px-4 py-3">
        <div className="text-xs font-bold uppercase tracking-wide text-mute">Pattern</div>
        {aralin.pattern.map((p) => (
          <div key={p} className="font-jp text-lg">
            {p}
          </div>
        ))}
      </div>

      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
        {aralin.paliwanag.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <h2 className="mt-6 text-lg font-bold">Mga halimbawa</h2>
      <ul className="mt-2 overflow-hidden rounded-2xl border border-line bg-card">
        {aralin.halimbawa.map((h) => (
          <li key={h.jp} className="flex items-start gap-3 border-t border-line px-4 py-3 first:border-t-0">
            <button
              onClick={() => say(h.jp)}
              aria-label={`Pakinggan: ${h.romaji}`}
              className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line hover:border-ai"
            >
              🔊
            </button>
            <div>
              <div className="font-jp text-lg leading-snug">{h.jp}</div>
              <div className="text-sm italic text-mute">{h.romaji}</div>
              <div className="text-sm">{h.tl}</div>
            </div>
          </li>
        ))}
      </ul>

      <AlissaSays className="mt-5">
        <span className="font-bold">Payo ko:</span> {aralin.tip}
      </AlissaSays>

      <h2 className="mt-8 text-lg font-bold">Quiz</h2>
      <GrammarQuiz aralin={aralin} onPass={onPass} next={next} onNext={onNext} />
    </article>
  );
}

type Q = { prompt: string; q?: string; choices: string[]; correct: string; explain: string };

function makeQuiz(aralin: Aralin): Q[] {
  return aralin.quiz.map((t) => ({
    prompt: t.prompt,
    q: t.q,
    choices: shuffle(t.choices),
    correct: t.choices[t.answer],
    explain: t.explain,
  }));
}

function GrammarQuiz({
  aralin,
  onPass,
  next,
  onNext,
}: {
  aralin: Aralin;
  onPass: () => void;
  next?: Aralin;
  onNext: () => void;
}) {
  const [qs, setQs] = useState<Q[]>(() => makeQuiz(aralin));
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const auth = useAuth();
  const [earned, setEarned] = useState<number | null>(null);
  const sentRef = useRef(false);

  const q = qs[qi];
  const done = qi >= qs.length;
  const xp = score * 2 + (score === qs.length ? 5 : 0);

  useEffect(() => {
    if (!done || sentRef.current) return;
    sentRef.current = true;
    if (score >= PASA) onPass();
    if (xp > 0 && auth.user) auth.addXp("grammar", aralin.id, xp).then(setEarned);
  }, [done, score, xp, auth, aralin.id, onPass]);

  const restart = () => {
    setQs(makeQuiz(aralin));
    setQi(0);
    setPicked(null);
    setScore(0);
    setEarned(null);
    sentRef.current = false;
  };

  if (done) {
    const pasado = score >= PASA;
    return (
      <div className="rounded-2xl border border-line bg-card px-4 py-6 text-center">
        <div className="text-mute">Iyong iskor</div>
        <div className="text-6xl font-bold leading-none text-shu">
          {score}/{qs.length}
        </div>
        <AlissaSays tone={pasado ? "ok" : "normal"} className="my-4">
          {score === qs.length
            ? "Perpekto! 🎉 Kabisado mo na ang araling ito."
            : pasado
              ? "Pasado! ✓ Basahin ulit ang mga mali mo para mas tumatak."
              : `Kailangan ng ${PASA} na tama para pumasa. Balikan ang paliwanag at mga halimbawa, tapos subukan ulit.`}
        </AlissaSays>
        {earned !== null && earned > 0 && <p className="-mt-2 mb-3 font-bold text-ai">+{earned} XP ✨</p>}
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={restart} className="min-h-12 rounded-xl border border-line bg-bg px-5 font-bold">
            Ulitin ang quiz
          </button>
          {pasado && next && (
            <button onClick={onNext} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
              Susunod: {next.title} →
            </button>
          )}
        </div>
      </div>
    );
  }

  const isRight = picked === q.correct;

  return (
    <div className="rounded-2xl border border-line bg-card px-4 py-5">
      <p className="text-sm text-mute">
        Tanong {qi + 1} / {qs.length} · Tama: {score}
      </p>
      <p className="mt-2 font-bold">{q.prompt}</p>
      {q.q && <p className="mt-1 font-jp text-2xl">{q.q}</p>}

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {q.choices.map((c) => {
          const showRight = picked && c === q.correct;
          const showWrong = picked === c && c !== q.correct;
          return (
            <button
              key={c}
              onClick={() => {
                if (picked) return;
                setPicked(c);
                if (c === q.correct) setScore((s) => s + 1);
              }}
              className={`min-h-12 rounded-xl border-2 px-3 py-2 text-left font-jp text-lg ${
                showRight ? "border-ok bg-okbg" : showWrong ? "border-shu bg-badbg" : "border-line bg-bg"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-4">
          <p className={`font-bold ${isRight ? "text-ok" : "text-shu"}`}>
            {isRight ? "Tama! 🎉" : `Mali. Ang tamang sagot: ${q.correct}`}
          </p>
          <p className="mt-1 text-sm">{q.explain}</p>
          <button
            onClick={() => {
              setPicked(null);
              setQi((i) => i + 1);
            }}
            className="mt-3 min-h-12 rounded-xl bg-shu px-5 font-bold text-white"
          >
            {qi + 1 < qs.length ? "Susunod" : "Tingnan ang iskor"}
          </button>
        </div>
      )}
    </div>
  );
}
