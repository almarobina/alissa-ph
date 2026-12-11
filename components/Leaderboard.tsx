"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { useAuth } from "./AuthProvider";
import AccountBar from "./AccountBar";
import { AlissaSays } from "./Alissa";

type Row = { rank: number; palayaw: string; xp: number; is_me: boolean };
type Period = "week" | "all";

const TABS: { id: Period; label: string }[] = [
  { id: "week", label: "Ngayong linggo" },
  { id: "all", label: "All-time" },
];
const LIMIT = 50;
const MEDAL = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { enabled, ready, user, palayaw } = useAuth();
  const [period, setPeriod] = useState<Period>("week");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const sb = getSupabase();
    if (!ready || !sb) return;
    let alive = true;
    setRows(null);
    setError(false);
    sb.rpc("leaderboard", { p_period: period, p_limit: LIMIT })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(true);
        else setRows(((data ?? []) as Row[]).map((r) => ({ ...r, rank: Number(r.rank), xp: Number(r.xp) })));
      })
      .then(undefined, () => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [period, ready, user, palayaw]);

  const me = rows?.find((r) => r.is_me);
  const top = rows?.filter((r) => r.rank <= LIMIT) ?? [];
  const meOutside = me && me.rank > LIMIT ? me : null;

  let message: React.ReactNode;
  if (ready && !enabled) message = "Hindi pa naka-setup ang leaderboard. Tingnan ang README para sa Supabase setup.";
  else if (!user) message = "Mag-login ka para makasali! Makakakuha ka ng XP kapag nasabi mo nang tama ang mga linya sa Usapan.";
  else if (me && me.rank === 1) message = `Ikaw ang #1, ${me.palayaw}! 👑 Ang galing mo, kabayan. Bantayan mo ang puwesto mo!`;
  else if (me) message = `Nasa #${me.rank} ka, ${me.palayaw}, may ${me.xp} XP. Mag-ensayo pa sa Usapan para umakyat!`;
  else message = "Wala ka pang XP dito. Subukan ang isang Usapan at magsalita gamit ang mic!";

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-bold text-ai hover:underline">← Lahat ng aralin</Link>
        <AccountBar showLeaderboardLink={false} />
      </div>

      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">🏆 Leaderboard</h1>
      <p className="text-sm text-mute">Sino ang pinakamagaling magsalita ng Japanese?</p>

      <AlissaSays className="mt-5">{message}</AlissaSays>

      <nav className="mt-6 flex gap-1 border-b-2 border-line">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setPeriod(t.id)}
            className={`-mb-0.5 min-h-11 flex-none border-b-[3px] px-4 font-bold ${
              period === t.id ? "border-shu text-ink" : "border-transparent text-mute"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>
      {period === "week" && <p className="mt-2 text-xs text-mute">Nagre-reset tuwing Lunes, 12:00 AM (oras sa Pilipinas).</p>}

      <div className="mt-4">
        {!enabled ? null : error ? (
          <p className="text-shu">Hindi ma-load ang leaderboard. Subukan ulit mamaya.</p>
        ) : rows === null ? (
          <p className="text-mute">Nilo-load…</p>
        ) : top.length === 0 ? (
          <p className="rounded-2xl border border-line bg-card p-6 text-center text-mute">
            Wala pang may XP {period === "week" ? "ngayong linggo" : ""}. Ikaw na ang mauna! 🚀
          </p>
        ) : (
          <ol className="overflow-hidden rounded-2xl border border-line bg-card">
            {top.map((r) => (
              <RowItem key={`${r.rank}-${r.palayaw}`} r={r} />
            ))}
            {meOutside && (
              <>
                <li className="border-t border-line px-4 py-1 text-center text-mute">⋯</li>
                <RowItem r={meOutside} />
              </>
            )}
          </ol>
        )}
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-card p-5 text-sm">
        <h2 className="text-lg font-bold">Paano makakuha ng XP</h2>
        <ul className="mt-2 space-y-1">
          <li>🎤 <b>10 XP</b> bawat linya sa Usapan na &quot;Tama!&quot; gamit ang mic</li>
          <li>⭐ <b>+20 XP</b> bonus kapag perpekto ang buong usapan (walang laktaw)</li>
          <li>🗣️ <b>2 XP</b> bawat salita sa Bokabularyo na nasabi nang tama (+5 kapag perpekto ang round)</li>
          <li>📖 <b>2 XP</b> bawat tamang sagot sa quiz ng Grammar (+5 kapag perpekto)</li>
          <li>📝 <b>2 XP</b> bawat tamang sagot sa Mock Test (+10 kapag pasado)</li>
          <li>✏️ <b>1 XP</b> bawat tamang sagot sa Quiz ng Hiragana/Katakana</li>
          <li className="text-mute">Hanggang 500 XP bawat araw.</li>
        </ul>
        <Link href="/japanese/usapan" className="mt-3 inline-block font-bold text-ai hover:underline">
          Mag-ensayo sa Usapan →
        </Link>
      </section>
    </main>
  );
}

function RowItem({ r }: { r: Row }) {
  return (
    <li
      className={`flex items-center gap-3 border-t border-line px-4 py-3 first:border-t-0 ${
        r.is_me ? "bg-okbg font-bold" : ""
      }`}
    >
      <span className="w-9 flex-none text-center text-lg font-bold">{MEDAL[r.rank - 1] ?? `#${r.rank}`}</span>
      <span className="min-w-0 flex-1 truncate">
        {r.palayaw}
        {r.is_me && <span className="ml-1 text-xs text-ok">(ikaw)</span>}
      </span>
      <span className="flex-none font-bold text-ai">{r.xp.toLocaleString("en-PH")} XP</span>
    </li>
  );
}
