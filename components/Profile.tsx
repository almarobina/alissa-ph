"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROGRESS_TOTAL, readProgress, type ProgressId } from "@/lib/progress";
import { AlissaSays } from "./Alissa";
import { useAuth } from "./AuthProvider";
import { IconGoogle } from "./icons";

const ROWS: { id: ProgressId; title: string; unit: string; href: string }[] = [
  { id: "hiragana", title: "Hiragana", unit: "letra", href: "/japanese/hiragana" },
  { id: "katakana", title: "Katakana", unit: "letra", href: "/japanese/katakana" },
  { id: "salita", title: "Bokabularyo", unit: "salita", href: "/japanese/bokabularyo" },
  { id: "grammar", title: "Grammar", unit: "aralin", href: "/japanese/grammar" },
  { id: "mock", title: "Mock Test (pinakamataas)", unit: "tama", href: "/japanese/mock-test" },
];

export default function Profile() {
  const { enabled, ready, user, palayaw, signIn, signOut } = useAuth();
  const [prog, setProg] = useState<Record<ProgressId, number> | null>(null);

  useEffect(() => {
    setProg(Object.fromEntries(ROWS.map((r) => [r.id, readProgress(r.id)])) as Record<ProgressId, number>);
  }, []);

  const pct = prog
    ? Math.round((ROWS.reduce((s, r) => s + Math.min(prog[r.id] / PROGRESS_TOTAL[r.id], 1), 0) / ROWS.length) * 100)
    : 0;

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <section className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5">
        <span className="grid h-16 w-16 flex-none place-items-center rounded-2xl bg-shu text-3xl font-bold text-white">
          {user && palayaw ? palayaw.slice(0, 1).toUpperCase() : "?"}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-bold">{user ? palayaw || "Kabayan" : "Bisita"}</h1>
          <p className="text-sm text-mute">
            {user ? "Naka-login gamit ang Google" : "Hindi naka-login · naka-save lang sa device na ito"}
          </p>
        </div>
      </section>

      {ready && enabled && (
        <div className="mt-3 flex flex-wrap gap-2">
          {user ? (
            <>
              <Link href="/leaderboard" className="flex min-h-11 items-center rounded-xl bg-shu px-4 font-bold text-white">
                🏆 Tingnan ang ranking
              </Link>
              <button onClick={signOut} className="min-h-11 rounded-xl border border-line bg-card px-4 font-bold">
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={signIn}
              className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-card px-4 font-bold hover:border-ai"
            >
              <IconGoogle /> Mag-login para sa leaderboard
            </button>
          )}
        </div>
      )}

      <AlissaSays className="mt-6" tone={pct >= 50 ? "ok" : "normal"}>
        {pct === 0
          ? "Wala pa tayong progress, kabayan. Simulan natin sa Hiragana!"
          : pct >= 80
            ? `${pct}% na ang natapos mo! Malapit ka nang maging handa sa Japan! ✈️`
            : `${pct}% na ang natapos mo. Tuloy-tuloy lang, kaya mo 'yan! 💪`}
      </AlissaSays>

      <h2 className="mt-7 text-xs font-bold uppercase tracking-widest text-mute">Progress mo</h2>
      <ul className="mt-3 overflow-hidden rounded-2xl border border-line bg-card">
        {ROWS.map((r) => {
          const n = prog?.[r.id] ?? 0;
          const total = PROGRESS_TOTAL[r.id];
          return (
            <li key={r.id} className="border-t border-line first:border-t-0">
              <Link href={r.href} className="block px-4 py-3 transition hover:bg-bg/40">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-bold">{r.title}</span>
                  <span className="text-mute">
                    {n}/{total} {r.unit}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-shu"
                    style={{ width: `${Math.min(n / total, 1) * 100}%` }}
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-mute">
        Ang progress ay naka-save sa browser na ito. Ang XP sa leaderboard ay naka-save online kapag naka-login.
      </p>
    </main>
  );
}
