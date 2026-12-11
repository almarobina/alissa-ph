"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { kanaList, shuffle, type Kana, type Script } from "@/data/kana";
import { say } from "@/lib/speak";
import RowPicker from "./RowPicker";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";

type Mode = "k" | "r"; // k = Kana → Romaji, r = Romaji → Kana
type Q = { ans: Kana; opts: Kana[] };

const QUESTIONS = 10;

export default function Quiz({ script, mark }: { script: Script; mark: (k: string, isKnown: boolean) => void }) {
  const [mode, setMode] = useState<Mode>("k");
  const [rows, setRows] = useState<Set<number>>(new Set([0, 1, 2]));
  const [qs, setQs] = useState<Q[]>([]);
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const { user, addXp } = useAuth();
  const [earned, setEarned] = useState<number | null>(null);
  const sentRef = useRef(false);

  const start = useCallback(() => {
    const all = kanaList(script);
    const pool = all.filter((x) => rows.has(x.row));
    setQs(
      shuffle(pool)
        .slice(0, QUESTIONS)
        .map((ans) => {
          // Mga maling pagpipilian: galing sa parehong seksyon (hal. combo sa combo), at iba ang romaji
          // para walang dalawang tamang sagot (hal. じ at ぢ ay parehong "ji").
          const others = (pool: Kana[]) => pool.filter((x) => x.k !== ans.k && x.r !== ans.r);
          const same = others(all.filter((x) => x.sec === ans.sec));
          const wrong = shuffle(same.length >= 3 ? same : others(all)).filter(
            (x, i, arr) => arr.findIndex((y) => y.r === x.r) === i
          );
          return { ans, opts: shuffle([ans, ...wrong.slice(0, 3)]) };
        })
    );
    setQi(0);
    setScore(0);
    setPicked(null);
    setEarned(null);
    sentRef.current = false;
  }, [script, rows]);

  useEffect(start, [start, mode]);

  const q = qs[qi];
  useEffect(() => {
    if (q && mode === "k") say(q.ans.k);
  }, [q, mode]);

  const choose = (k: string) => {
    if (!q || picked) return;
    setPicked(k);
    const ok = k === q.ans.k;
    if (ok) setScore((s) => s + 1);
    mark(q.ans.k, ok);
    say(q.ans.k);
  };

  const done = qs.length > 0 && qi >= qs.length;
  const pct = qs.length ? Math.round((score / qs.length) * 100) : 0;

  // XP: 1 bawat tamang sagot (para sa leaderboard, kapag naka-login).
  useEffect(() => {
    if (!done || sentRef.current || score <= 0 || !user) return;
    sentRef.current = true;
    addXp("quiz", script, score).then(setEarned);
  }, [done, score, user, addXp, script]);

  return (
    <div>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex overflow-hidden rounded-xl border border-line">
          {(["k", "r"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`min-h-11 px-3.5 ${mode === m ? "bg-ai font-bold text-bg" : "bg-card"}`}
            >
              {m === "k" ? "Kana → Romaji" : "Romaji → Kana"}
            </button>
          ))}
        </div>
        <b>{done ? "Tapos na" : q ? `Tanong ${qi + 1} / ${qs.length} · Iskor ${score}` : ""}</b>
      </div>

      <RowPicker script={script} selected={rows} onChange={setRows} />

      <div className="mx-auto max-w-[520px] rounded-2xl border border-line bg-card px-4 py-6 text-center">
        {done ? (
          <>
            <div className="text-mute">Iyong iskor</div>
            <div className="text-6xl font-bold leading-none text-shu">
              {score}/{qs.length}
            </div>
            <AlissaSays tone={pct >= 80 ? "ok" : "normal"} className="my-4">
              {pct >= 80
                ? "Galing mo, kabayan! Handa ka na sa susunod na hanay."
                : pct >= 50
                ? "Ayos! Kaunting ensayo pa natin sa flashcards."
                : "Okay lang 'yan. Balikan muna natin ang chart at flashcards, tapos subukan ulit."}
            </AlissaSays>
            {earned !== null && earned > 0 && <p className="-mt-2 mb-3 font-bold text-ai">+{earned} XP ✨</p>}
            <button onClick={start} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">Ulitin ang quiz</button>
          </>
        ) : q ? (
          <>
            {mode === "k" ? (
              <>
                <div className="font-jp text-[clamp(80px,22vw,120px)] leading-tight">{q.ans.k}</div>
                <div className="text-mute">Ano ang basa nito?</div>
              </>
            ) : (
              <>
                <div className="text-6xl font-bold text-ai">{q.ans.r}</div>
                <div className="text-mute">Alin ang tamang {script}?</div>
              </>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {q.opts.map((o) => {
                const isAns = picked && o.k === q.ans.k;
                const isWrong = picked === o.k && o.k !== q.ans.k;
                return (
                  <button
                    key={o.k}
                    onClick={() => choose(o.k)}
                    className={`min-h-16 rounded-xl border-2 font-bold ${mode === "r" ? "font-jp text-4xl" : "text-2xl"} ${
                      isAns ? "border-ok bg-okbg" : isWrong ? "border-shu bg-badbg" : "border-line bg-bg"
                    }`}
                  >
                    {mode === "k" ? o.r : o.k}
                  </button>
                );
              })}
            </div>

            <div className={`mt-3.5 min-h-7 font-bold ${picked === q.ans.k ? "text-ok" : "text-shu"}`}>
              {picked && (picked === q.ans.k ? "Tama! 🎉" : `Mali. Ang ${q.ans.k} ay "${q.ans.r}".`)}
            </div>

            {picked && (
              <button
                onClick={() => {
                  setPicked(null);
                  setQi((i) => i + 1);
                }}
                className="mt-2 min-h-12 rounded-xl bg-shu px-5 font-bold text-white"
              >
                {qi + 1 < qs.length ? "Susunod" : "Tingnan ang iskor"}
              </button>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}
