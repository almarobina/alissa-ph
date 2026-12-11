"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { forms, type Paksa, type Salita } from "@/data/bokabularyo";
import { shuffle } from "@/data/kana";
import { bestScore, PASS } from "@/lib/match";
import { hush, say } from "@/lib/speak";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";

const ROUND = 10;
type Phase = "ready" | "listening" | "tama" | "mali";

const ERRORS: Record<string, string> = {
  "not-allowed": "Hindi pinayagan ang mikropono. I-allow ang mic sa browser settings.",
  "service-not-allowed": "Hindi pinayagan ang mikropono. I-allow ang mic sa browser settings.",
  "no-speech": "Wala akong narinig. Pindutin ulit ang 🎤 at magsalita nang malinaw.",
  "audio-capture": "Walang nakitang mikropono sa device na ito.",
  network: "Kailangan ng internet para sa voice practice.",
};

/** 🎤 Magsalita: 10 salita bawat round. 2 XP bawat tama gamit ang mic, +5 kapag perpekto. */
export default function SalitaPractice({ paksa, onSaid }: { paksa: Paksa; onSaid: (jp: string) => void }) {
  const [round, setRound] = useState<Salita[]>(() => shuffle(paksa.words).slice(0, ROUND));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const [tama, setTama] = useState(0);
  const sr = useSpeechRecognition();
  const auth = useAuth();
  const [earned, setEarned] = useState<number | null | "saving">("saving");
  const sentRef = useRef(false);

  const word = round[idx];
  const done = idx >= round.length;
  const xp = tama * 2 + (tama === round.length ? 5 : 0);

  const next = useCallback(() => {
    setPhase("ready");
    setHeard("");
    setError("");
    setIdx((i) => i + 1);
  }, []);

  useEffect(() => {
    if (phase !== "tama") return;
    const t = setTimeout(next, 1100);
    return () => clearTimeout(t);
  }, [phase, next]);

  useEffect(() => {
    if (!done || sentRef.current || xp <= 0 || !auth.user) return;
    sentRef.current = true;
    auth.addXp("salita", paksa.id, xp).then(setEarned);
  }, [done, xp, auth, paksa.id]);

  useEffect(() => () => hush(), []);

  const speak = () => {
    if (!word || sr.listening) return;
    hush();
    setError("");
    setHeard("");
    setPhase("listening");
    sr.listen(
      (alts) => {
        setHeard(alts[0] ?? "");
        if (bestScore(alts, forms(word)) >= PASS) {
          setTama((t) => t + 1);
          onSaid(word.jp);
          setPhase("tama");
        } else setPhase("mali");
      },
      (code) => {
        setPhase("ready");
        if (code !== "aborted") setError(ERRORS[code] ?? "May problema sa mic. Subukan ulit o pindutin ang Laktawan.");
      }
    );
  };

  const restart = () => {
    hush();
    setRound(shuffle(paksa.words).slice(0, ROUND));
    setIdx(0);
    setTama(0);
    setPhase("ready");
    setHeard("");
    setError("");
    setEarned("saving");
    sentRef.current = false;
  };

  if (done) {
    return (
      <div className="mx-auto max-w-[520px] text-center">
        <div className="text-mute">Nasabi mo nang tama</div>
        <div className="text-6xl font-bold leading-none text-shu">
          {tama}/{round.length}
        </div>
        <AlissaSays tone={tama === round.length ? "ok" : "normal"} className="my-4">
          {tama === round.length
            ? "Perpekto, kabayan! 🎉 Ang linaw ng pagbigkas mo."
            : tama >= round.length / 2
              ? "Ayos! Ulitin natin para makuha mo lahat."
              : "Okay lang 'yan. Pakinggan muna ang 🔊 bawat salita, tapos gayahin."}
        </AlissaSays>
        <XpLine xp={xp} earned={earned} />
        <button onClick={restart} className="mt-3 min-h-12 rounded-xl bg-shu px-5 font-bold text-white">
          Bagong round
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[520px]">
      {sr.supported === false && (
        <AlissaSays tone="bad" className="mb-4">
          Gamitin ang Chrome para sa voice practice. Sa ngayon, basahin mo nang malakas ang salita at pindutin ang
          &quot;Susunod&quot;.
        </AlissaSays>
      )}

      <p className="mb-2 text-center text-sm text-mute">
        Salita {idx + 1} sa {round.length} · Tama: {tama}
      </p>

      <div
        className={`rounded-2xl border-2 bg-card px-4 py-6 text-center ${
          phase === "tama" ? "border-ok" : phase === "mali" ? "border-shu" : "border-line"
        }`}
      >
        <div className="text-lg font-bold">{word.tl}</div>
        <div className="mt-2 font-jp text-[clamp(36px,10vw,56px)] leading-tight">{word.jp}</div>
        {word.kanji && <div className="font-jp text-xl text-mute">{word.kanji}</div>}
        <div className="mt-1 italic text-mute">{word.romaji}</div>
        <button onClick={() => say(word.jp)} className="mt-3 min-h-10 font-bold text-ai hover:underline">
          🔊 Pakinggan
        </button>
      </div>

      <div className="mt-4 min-h-12 text-center">
        {phase === "tama" && <div className="text-2xl font-bold text-ok">Tama! 🎉</div>}
        {phase === "mali" && (
          <AlissaSays tone="bad">
            Medyo malayo pa. Ang narinig ko ay <span className="font-jp">「{heard || "…"}」</span>. Pakinggan ang 🔊 at
            subukan ulit.
          </AlissaSays>
        )}
        {phase === "listening" && <div className="font-bold text-ai">🎙️ Nakikinig… sabihin mo na.</div>}
        {error && <div className="text-sm font-bold text-shu">{error}</div>}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {sr.supported === false ? (
          <button onClick={next} className="min-h-12 flex-1 rounded-xl bg-shu px-5 font-bold text-white sm:flex-none">
            Susunod →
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
          onClick={next}
          disabled={phase === "tama"}
          className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold disabled:opacity-50"
        >
          Laktawan
        </button>
      </div>
    </div>
  );
}

function XpLine({ xp, earned }: { xp: number; earned: number | null | "saving" }) {
  const { enabled, user, signIn } = useAuth();
  if (xp <= 0) return <p className="text-sm text-mute">Gamitin ang 🎤 para makakuha ng XP.</p>;
  if (!enabled) return <p className="font-bold text-ai">+{xp} XP</p>;
  if (!user) {
    return (
      <p className="text-sm">
        <b className="text-ai">+{xp} XP</b> sana!{" "}
        <button onClick={signIn} className="font-bold text-ai underline">
          Mag-login
        </button>{" "}
        para ma-save ito sa leaderboard sa susunod.
      </p>
    );
  }
  if (earned === "saving") return <p className="text-sm text-mute">Sine-save ang XP…</p>;
  if (earned === null) return <p className="text-sm text-shu">Hindi na-save ang XP. Subukan ulit mamaya.</p>;
  return (
    <p className="font-bold text-ai">
      +{earned} XP ✨{" "}
      {earned < xp && <span className="text-sm font-normal text-mute">(naabot mo na ang 500 XP ngayong araw)</span>}
    </p>
  );
}
