"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Line, Usapan } from "@/data/usapan";
import { hush, say } from "@/lib/speak";
import { bestScore, PASS } from "@/lib/match";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";

type Result = "tama" | "nasabi" | "laktaw";
type Phase = "ready" | "listening" | "tama" | "mali";

const ERRORS: Record<string, string> = {
  "not-allowed": "Hindi pinayagan ang mikropono. I-allow ang mic sa browser settings, o pindutin ang Laktawan.",
  "service-not-allowed": "Hindi pinayagan ang mikropono. I-allow ang mic sa browser settings, o pindutin ang Laktawan.",
  "no-speech": "Wala akong narinig. Pindutin ulit ang 🎤 at magsalita nang malinaw.",
  "audio-capture": "Walang nakitang mikropono sa device na ito.",
  network: "Kailangan ng internet para sa voice practice. Subukan ulit.",
};

export default function UsapanPractice({ usapan, onBack }: { usapan: Usapan; onBack: () => void }) {
  const { lines } = usapan;
  const [idx, setIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const [results, setResults] = useState<Record<number, Result>>({});
  const sr = useSpeechRecognition();
  const bottomRef = useRef<HTMLDivElement>(null);

  const line: Line | undefined = lines[idx];
  const done = idx >= lines.length;
  const myLines = lines.filter((l) => l.who === "ikaw").length;

  const next = useCallback((r?: Result) => {
    if (r) setResults((prev) => ({ ...prev, [idx]: r }));
    setPhase("ready");
    setHeard("");
    setError("");
    setIdx((i) => i + 1);
  }, [idx]);

  // Linya ng kausap: basahin nang malakas, tapos tuloy sa susunod.
  useEffect(() => {
    if (!line || line.who !== "kausap") return;
    setSpeaking(true);
    const cancel = say(line.jp, () => {
      setSpeaking(false);
      setIdx((i) => i + 1);
    });
    return () => {
      cancel();
      setSpeaking(false);
    };
  }, [line]);

  // Tama: ipakita sandali ang "Tama! 🎉", tapos tuloy.
  useEffect(() => {
    if (phase !== "tama") return;
    const t = setTimeout(() => next("tama"), 1300);
    return () => clearTimeout(t);
  }, [phase, next]);

  useEffect(() => {
    try {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    } catch {
      /* lumang browser */
    }
  }, [idx, phase, error]);

  useEffect(() => () => hush(), []);

  const speak = () => {
    if (!line || line.who !== "ikaw" || sr.listening) return;
    hush();
    setError("");
    setHeard("");
    setPhase("listening");
    sr.listen(
      (alts) => {
        setHeard(alts[0] ?? "");
        setPhase(bestScore(alts, [line.jp, ...(line.alt ?? [])]) >= PASS ? "tama" : "mali");
      },
      (code) => {
        setPhase("ready");
        if (code !== "aborted") setError(ERRORS[code] ?? "May problema sa mic. Subukan ulit o pindutin ang Laktawan.");
      }
    );
  };

  // XP: 10 bawat linyang "Tama!" gamit ang mic, +20 kapag perpekto.
  const auth = useAuth();
  const micTama = Object.values(results).filter((r) => r === "tama").length;
  const xp = micTama * 10 + (micTama === myLines ? 20 : 0);
  const [earned, setEarned] = useState<number | null | "saving">("saving");
  const sentRef = useRef(false);

  useEffect(() => {
    if (!done || sentRef.current || xp <= 0 || !auth.user) return;
    sentRef.current = true;
    setEarned("saving");
    auth.addXp("usapan", usapan.id, xp).then(setEarned);
  }, [done, xp, auth, usapan.id]);

  const restart = () => {
    hush();
    sentRef.current = false;
    setEarned("saving");
    setResults({});
    setPhase("ready");
    setHeard("");
    setError("");
    setIdx(0);
  };

  const shown = lines.slice(0, Math.min(idx + 1, lines.length));
  const okCount = Object.values(results).filter((r) => r !== "laktaw").length;

  return (
    <div className="flex min-h-[calc(100dvh-10rem)] flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button onClick={onBack} className="min-h-11 text-sm font-bold text-ai hover:underline">
          ← Ibang usapan
        </button>
        <b className="text-sm text-mute">
          {Math.min(idx + 1, lines.length)} / {lines.length}
        </b>
      </div>

      <h2 className="text-2xl font-bold">{usapan.title}</h2>
      <p className="text-sm text-mute">Kausap mo: {usapan.kausap}</p>

      {sr.supported === false && (
        <AlissaSays tone="bad" className="mt-3">
          Gamitin ang Chrome para sa voice practice. Sa ngayon, basahin mo nang malakas ang linya mo at pindutin ang
          button kapag nasabi mo na.
        </AlissaSays>
      )}

      <div className="mt-4 flex flex-1 flex-col gap-3 pb-4">
        <AlissaSays className="mb-2">
          <span className="font-bold">Payo ko:</span> {usapan.tip}
        </AlissaSays>
        {shown.map((l, i) => {
          const current = i === idx;
          const mine = l.who === "ikaw";
          return (
            <div key={i} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
              <span className="mb-1 px-1 text-xs font-bold text-mute">
                {mine ? "Ikaw" : usapan.kausap}
                {!mine && current && speaking && " · nagsasalita…"}
              </span>
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
                  mine
                    ? current
                      ? "rounded-br-sm border-2 border-dashed border-shu bg-card"
                      : "rounded-br-sm bg-ai text-bg"
                    : "rounded-bl-sm border border-line bg-card"
                }`}
              >
                {mine && current && <div className="mb-1 text-xs font-bold text-shu">Ikaw na! Sabihin ito:</div>}
                <div className="font-jp text-xl leading-snug sm:text-2xl">{l.jp}</div>
                <div className={`mt-1 text-sm italic ${mine && !current ? "opacity-80" : "text-mute"}`}>{l.romaji}</div>
                <div className={`mt-0.5 text-sm ${mine && !current ? "opacity-90" : ""}`}>{l.tl}</div>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    onClick={() => say(l.jp)}
                    aria-label="Pakinggan"
                    className={`min-h-9 text-sm font-bold ${mine && !current ? "text-bg" : "text-ai"} hover:underline`}
                  >
                    🔊 Pakinggan
                  </button>
                  {results[i] && (
                    <span className="text-xs font-bold opacity-90">
                      {results[i] === "tama" ? "✓ Tama" : results[i] === "nasabi" ? "✓ Nasabi" : "⏭ Nilaktawan"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-16 z-20 -mx-4 sm:bottom-0 border-t border-line bg-bg/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        {done ? (
          <div className="text-center">
            <AlissaSays tone={okCount === myLines ? "ok" : "normal"}>
              <div className="text-xl font-bold">Tapos na! 🎉</div>
              Nasabi mo ang {okCount} sa {myLines} na linya.{" "}
              {okCount === myLines
                ? "Ang galing mo, kabayan! Handa ka na para sa totoong usapan."
                : okCount >= myLines / 2
                ? "Ayos! Ulitin natin para makuha mo lahat."
                : "Okay lang 'yan. Pakinggan muna ang 🔊 bawat linya, tapos subukan ulit."}
            </AlissaSays>
            <XpNote xp={xp} earned={earned} />
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button onClick={restart} className="min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
                Ulitin
              </button>
              <button onClick={onBack} className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold">
                Ibang usapan
              </button>
            </div>
          </div>
        ) : line?.who === "kausap" ? (
          <p className="min-h-12 text-center leading-[3rem] text-mute">Makinig muna kay {usapan.kausap}…</p>
        ) : (
          <div className="text-center">
            {phase === "tama" && (
              <AlissaSays tone="ok" className="mb-3">
                <span className="text-xl font-bold text-ok">Tama! 🎉</span> Ang galing!
              </AlissaSays>
            )}
            {phase === "mali" && (
              <AlissaSays tone="bad" className="mb-3">
                <span className="font-bold text-shu">Medyo malayo pa, kabayan.</span> Ang narinig ko ay{" "}
                <span className="font-jp">「{heard || "…"}」</span>. Pakinggan muna ang 🔊, tapos subukan ulit.
              </AlissaSays>
            )}
            {phase === "listening" && <div className="mb-2 font-bold text-ai">🎙️ Nakikinig… magsalita ka na.</div>}
            {error && <div className="mb-2 text-sm font-bold text-shu">{error}</div>}

            <div className="flex flex-wrap justify-center gap-2">
              {sr.supported === false ? (
                <button
                  onClick={() => next("nasabi")}
                  className="min-h-12 flex-1 rounded-xl bg-shu px-5 font-bold text-white sm:flex-none"
                >
                  ✓ Nasabi ko na
                </button>
              ) : sr.listening ? (
                <button
                  onClick={sr.stop}
                  className="min-h-12 flex-1 animate-pulse rounded-xl bg-ai px-5 font-bold text-bg sm:flex-none"
                >
                  ⏹ Ihinto
                </button>
              ) : (
                <button
                  onClick={speak}
                  disabled={phase === "tama" || sr.supported === null}
                  className="min-h-12 flex-1 rounded-xl bg-shu px-5 font-bold text-white disabled:opacity-50 sm:flex-none"
                >
                  {phase === "mali" ? "🎤 Subukan ulit" : "🎤 Magsalita"}
                </button>
              )}
              <button
                onClick={() => next("laktaw")}
                disabled={phase === "tama"}
                className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold disabled:opacity-50"
              >
                Laktawan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function XpNote({ xp, earned }: { xp: number; earned: number | null | "saving" }) {
  const { enabled, user, signIn } = useAuth();
  if (xp <= 0) {
    return <p className="mt-2 text-sm text-mute">Walang XP ngayon. Gamitin ang 🎤 para makakuha ng XP sa susunod.</p>;
  }
  if (!enabled) return <p className="mt-2 font-bold text-ai">+{xp} XP</p>;
  if (!user) {
    return (
      <p className="mt-2 text-sm">
        <b className="text-ai">+{xp} XP</b> sana!{" "}
        <button onClick={signIn} className="font-bold text-ai underline">
          Mag-login
        </button>{" "}
        para ma-save ang XP mo sa leaderboard sa susunod.
      </p>
    );
  }
  if (earned === "saving") return <p className="mt-2 text-sm text-mute">Sine-save ang XP…</p>;
  if (earned === null) return <p className="mt-2 text-sm text-shu">Hindi na-save ang XP. May internet ka ba?</p>;
  return (
    <p className="mt-2 font-bold text-ai">
      +{earned} XP ✨{" "}
      {earned < xp && <span className="text-sm font-normal text-mute">(naabot mo na ang 500 XP ngayong araw)</span>}
    </p>
  );
}
