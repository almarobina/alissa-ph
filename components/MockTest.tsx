"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { PER_SEKSYON, SEKSYON, TANONG, type TestTanong } from "@/data/mocktest";
import { shuffle } from "@/data/kana";
import { hush, say } from "@/lib/speak";
import AccountBar from "./AccountBar";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";

/** Haba ng test, sa segundo. */
const ORAS = 20 * 60;
/** Bahagdan para pumasa (katulad ng 200/250 ng JFT-Basic). */
const PASA_PCT = 0.8;
const BEST_KEY = "mocktest-best";

type Q = TestTanong & { shown: string[]; correct: string };

function makeTest(): Q[] {
  return SEKSYON.flatMap((s) =>
    shuffle(TANONG.filter((t) => t.sec === s.id))
      .slice(0, PER_SEKSYON)
      .map((t) => ({ ...t, shown: shuffle(t.choices), correct: t.choices[t.answer] })),
  );
}

function readBest(): number | null {
  try {
    const v = window.localStorage.getItem(BEST_KEY);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

/** font-jp lang kung may letrang Japanese. */
const jpFont = (t: string) => (/[\u3040-\u30ff\u4e00-\u9fff]/.test(t) ? "font-jp" : "");

function mmss(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

export default function MockTest() {
  const [qs, setQs] = useState<Q[] | null>(null);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [qi, setQi] = useState(0);
  const [left, setLeft] = useState(ORAS);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<number | null>(null);

  useEffect(() => setBest(readBest()), []);

  const start = () => {
    const t = makeTest();
    setQs(t);
    setAnswers(t.map(() => null));
    setQi(0);
    setLeft(ORAS);
    setFinished(false);
    try {
      window.scrollTo({ top: 0 });
    } catch {
      /* lumang browser */
    }
  };

  const finish = useCallback(() => {
    hush();
    setFinished(true);
    try {
      window.scrollTo({ top: 0 });
    } catch {
      /* lumang browser */
    }
  }, []);

  // Timer: tatakbo lang habang may test at hindi pa tapos.
  const running = qs !== null && !finished;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => Math.max(l - 1, 0)), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (running && left === 0) finish();
  }, [running, left, finish]);

  // Patigilin ang boses kapag umalis sa page.
  useEffect(() => () => hush(), []);

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-bold text-ai hover:underline">
          ← Lahat ng aralin
        </Link>
        {!running && <AccountBar />}
      </div>

      {!qs ? (
        <Intro best={best} onStart={start} />
      ) : finished ? (
        <Resulta qs={qs} answers={answers} usedSec={ORAS - left} onRestart={start} onBest={setBest} />
      ) : (
        <Pagsusulit
          qs={qs}
          qi={qi}
          answers={answers}
          left={left}
          onPick={(c) => setAnswers((a) => a.map((x, i) => (i === qi ? c : x)))}
          onGo={(i) => {
            hush();
            setQi(i);
          }}
          onFinish={finish}
        />
      )}
    </main>
  );
}

function Intro({ best, onStart }: { best: number | null; onStart: () => void }) {
  const total = SEKSYON.length * PER_SEKSYON;
  return (
    <>
      <header className="mt-3 flex items-center gap-3">
        <div className="grid h-14 w-14 -rotate-3 place-items-center rounded-xl bg-shu font-jp text-3xl text-white shadow-[0_3px_0_#a82d1b]">
          試
        </div>
        <div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Mock Test</h1>
          <p className="text-sm text-mute">
            Ensayo para sa JFT-Basic / JLPT N5
            {best !== null && <> · Pinakamataas mo: {best}/{total}</>}
          </p>
        </div>
      </header>

      <AlissaSays className="mt-5">
        Parang totoong exam ito, kabayan: walang sagot na ipapakita hangga&apos;t hindi ka tapos. Huwag kabahan, ensayo
        lang ito! Pagkatapos, makikita mo ang paliwanag sa bawat tanong.
      </AlissaSays>

      <div className="mt-5 rounded-2xl border border-line bg-card p-4">
        <h2 className="font-bold">
          {total} na tanong · {ORAS / 60} minuto
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {SEKSYON.map((s, i) => (
            <li key={s.id} className="flex items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2">
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-ai text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-bold leading-tight">{s.title}</span>
                <span className="block font-jp text-sm text-mute">
                  {s.jp} · {PER_SEKSYON} tanong
                </span>
              </span>
            </li>
          ))}
        </ul>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-mute">
          <li>Sa Pakikinig, pindutin ang 🔊 para marinig ang audio. Siguraduhing naka-on ang tunog.</li>
          <li>Pwede kang bumalik at magpalit ng sagot bago mo i-submit.</li>
          <li>
            Pasado kapag {Math.round(PASA_PCT * 100)}% pataas ang tama (katulad ng 200/250 ng JFT-Basic). Iba-iba ang
            tanong bawat subok.
          </li>
        </ul>
        <button onClick={onStart} className="mt-5 min-h-12 w-full rounded-xl bg-shu px-5 text-lg font-bold text-white">
          Simulan ang test
        </button>
      </div>
    </>
  );
}

function TextBox({ text }: { text: string }) {
  return (
    <div className="mt-3 whitespace-pre-line rounded-xl border-2 border-dashed border-line bg-bg px-4 py-3 font-jp text-xl leading-relaxed">
      {text}
    </div>
  );
}

function Pagsusulit({
  qs,
  qi,
  answers,
  left,
  onPick,
  onGo,
  onFinish,
}: {
  qs: Q[];
  qi: number;
  answers: (string | null)[];
  left: number;
  onPick: (c: string) => void;
  onGo: (i: number) => void;
  onFinish: () => void;
}) {
  const q = qs[qi];
  const sec = SEKSYON.find((s) => s.id === q.sec)!;
  const secNum = SEKSYON.indexOf(sec) + 1;
  const answered = answers.filter((a) => a !== null).length;
  const last = qi === qs.length - 1;
  const [confirm, setConfirm] = useState(false);

  // Sa Pakikinig, kusang patugtugin ang audio pagbukas ng tanong.
  useEffect(() => {
    if (q.audio) say(q.audio);
  }, [q]);

  return (
    <div className="mt-3">
      <div className="sticky top-0 z-10 -mx-4 border-b border-line bg-bg/95 px-4 py-2 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-bold">
            Tanong {qi + 1} / {qs.length}
          </span>
          <span className={`font-mono text-base font-bold ${left <= 60 ? "text-shu" : ""}`} aria-label="Natitirang oras">
            ⏱ {mmss(left)}
          </span>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden>
          {qs.map((_, i) => (
            <button
              key={i}
              tabIndex={-1}
              onClick={() => onGo(i)}
              className={`h-2 flex-1 rounded-full ${
                i === qi ? "bg-shu" : answers[i] !== null ? "bg-ai" : "bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm font-bold text-shu">
        Bahagi {secNum}: {sec.title} <span className="font-jp font-normal text-mute">{sec.jp}</span>
      </p>

      <div className="mt-2 rounded-2xl border border-line bg-card px-4 py-5">
        <p className="font-bold">{q.prompt}</p>
        {q.text && <TextBox text={q.text} />}
        {q.audio && (
          <button
            onClick={() => say(q.audio!)}
            className="mt-3 flex min-h-12 items-center gap-2 rounded-xl border-2 border-ai px-4 font-bold text-ai"
          >
            🔊 Pakinggan ulit
          </button>
        )}

        <div className="mt-4 grid gap-2">
          {q.shown.map((c) => (
            <button
              key={c}
              onClick={() => onPick(c)}
              aria-pressed={answers[qi] === c}
              className={`min-h-12 rounded-xl border-2 px-3 py-2 text-left text-lg ${jpFont(c)} ${
                answers[qi] === c ? "border-ai bg-ai/10" : "border-line bg-bg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onGo(qi - 1)}
          disabled={qi === 0}
          className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold disabled:opacity-40"
        >
          ← Bumalik
        </button>
        {last ? (
          <button onClick={() => setConfirm(true)} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
            Tapusin ang test
          </button>
        ) : (
          <button onClick={() => onGo(qi + 1)} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
            Susunod →
          </button>
        )}
      </div>

      {!last && (
        <button onClick={() => setConfirm(true)} className="mt-3 text-sm text-mute underline">
          Tapusin na ngayon
        </button>
      )}

      {confirm && (
        <div className="mt-4 rounded-2xl border-2 border-shu bg-card p-4">
          <p className="font-bold">I-submit na ang test?</p>
          <p className="mt-1 text-sm text-mute">
            {answered} sa {qs.length} ang nasagutan mo.
            {answered < qs.length && " Mali ang bibilangin sa mga walang sagot."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={onFinish} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
              Oo, i-submit
            </button>
            <button onClick={() => setConfirm(false)} className="min-h-12 rounded-xl border border-line bg-bg px-5 font-bold">
              Hindi pa
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Resulta({
  qs,
  answers,
  usedSec,
  onRestart,
  onBest,
}: {
  qs: Q[];
  answers: (string | null)[];
  usedSec: number;
  onRestart: () => void;
  onBest: (n: number) => void;
}) {
  const auth = useAuth();
  const [earned, setEarned] = useState<number | null>(null);
  const sentRef = useRef(false);

  const score = qs.filter((q, i) => answers[i] === q.correct).length;
  const pasado = score >= Math.ceil(qs.length * PASA_PCT);
  const xp = score * 2 + (pasado ? 10 : 0);
  const bySec = SEKSYON.map((s) => {
    const idx = qs.map((q, i) => (q.sec === s.id ? i : -1)).filter((i) => i >= 0);
    return { ...s, total: idx.length, tama: idx.filter((i) => answers[i] === qs[i].correct).length };
  });
  const weakest = bySec.reduce((a, b) => (b.tama / b.total < a.tama / a.total ? b : a));

  useEffect(() => {
    if (sentRef.current) return;
    sentRef.current = true;
    try {
      const prev = readBest();
      if (prev === null || score > prev) {
        window.localStorage.setItem(BEST_KEY, String(score));
        onBest(score);
      }
    } catch {
      /* walang localStorage */
    }
    if (xp > 0 && auth.user) auth.addXp("test", "mock-test", xp).then(setEarned);
  }, [score, xp, auth, onBest]);

  const sabi =
    score === qs.length
      ? "Perpekto! 🎉 Handa ka na talaga, kabayan!"
      : pasado
        ? `Pasado! ✓ Ang galing mo! Pero balikan pa rin ang ${weakest.title}, diyan ka pinakamaraming mali.`
        : `Malapit na! Kailangan ng ${Math.ceil(qs.length * PASA_PCT)} na tama para pumasa. Pag-aralan ang ${weakest.title} at subukan ulit.`;

  return (
    <div className="mt-3">
      <div className="rounded-2xl border border-line bg-card px-4 py-6 text-center">
        <div className="text-mute">Iyong iskor</div>
        <div className="text-6xl font-bold leading-none text-shu">
          {score}/{qs.length}
        </div>
        <div className={`mt-2 font-bold ${pasado ? "text-ok" : "text-shu"}`}>
          {pasado ? "PASADO ✓" : "Hindi pa pasado"} · {mmss(usedSec)} ang ginamit
        </div>
        <AlissaSays tone={pasado ? "ok" : "normal"} className="my-4 text-left">
          {sabi}
        </AlissaSays>
        {earned !== null && earned > 0 && <p className="-mt-2 mb-3 font-bold text-ai">+{earned} XP ✨</p>}

        <ul className="grid gap-2 text-left">
          {bySec.map((s) => (
            <li key={s.id}>
              <div className="flex justify-between text-sm">
                <span className="font-bold">{s.title}</span>
                <span>
                  {s.tama}/{s.total}
                </span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-line">
                <div
                  className={`h-full rounded-full ${s.tama / s.total >= PASA_PCT ? "bg-ok" : "bg-shu"}`}
                  style={{ width: `${(s.tama / s.total) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <button onClick={onRestart} className="mt-5 min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
          Bagong test (ibang tanong)
        </button>
      </div>

      <h2 className="mt-8 text-lg font-bold">Pagsusuri ng mga sagot</h2>
      <ol className="mt-2 grid gap-3">
        {qs.map((q, i) => (
          <Pagsusuri key={q.id} q={q} num={i + 1} sagot={answers[i]} />
        ))}
      </ol>
    </div>
  );
}

function Pagsusuri({ q, num, sagot }: { q: Q; num: number; sagot: string | null }) {
  const tama = sagot === q.correct;
  const secTitle = SEKSYON.find((s) => s.id === q.sec)?.title;
  return (
    <li className={`rounded-2xl border border-l-4 border-line bg-card px-4 py-3 ${tama ? "border-l-ok" : "border-l-shu"}`}>
      <p className="text-xs font-bold uppercase tracking-wide text-mute">
        {num}. {secTitle}
      </p>
      <p className="mt-1 font-bold">{q.prompt}</p>
      {q.text && <TextBox text={q.text} />}
      {q.audio && (
        <div className="mt-2 flex items-start gap-2">
          <button
            onClick={() => say(q.audio!)}
            aria-label="Pakinggan ang audio"
            className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line hover:border-ai"
          >
            🔊
          </button>
          <p className="font-jp text-lg">{q.audio}</p>
        </div>
      )}
      <p className={`mt-2 ${jpFont(sagot ?? "")} ${tama ? "text-ok" : "text-shu"}`}>
        {tama ? "✓ " : "✗ "}Sagot mo: {sagot ?? "(walang sagot)"}
      </p>
      {!tama && <p className={`${jpFont(q.correct)} text-ok`}>Tamang sagot: {q.correct}</p>}
      <p className="mt-1 text-sm">{q.explain}</p>
    </li>
  );
}
