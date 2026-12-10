"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { AlissaSays } from "./Alissa";

/** Login, palayaw at logout. Nakatago kapag hindi naka-setup ang Supabase. */
export default function AccountBar({ showLeaderboardLink = true }: { showLeaderboardLink?: boolean }) {
  const { enabled, ready, user, palayaw, signIn, signOut } = useAuth();

  if (!ready || !enabled) return null;

  if (!user) {
    return (
      <div className="flex flex-wrap items-center justify-end gap-2 text-sm">
        <span className="text-mute">Sumali sa leaderboard:</span>
        <button onClick={signIn} className="min-h-10 rounded-xl border border-line bg-card px-3.5 font-bold hover:border-ai">
          Mag-login gamit ang Google
        </button>
      </div>
    );
  }

  if (palayaw === undefined) return <div className="h-10" aria-hidden />;
  if (palayaw === null) return <PalayawForm />;

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm">
      <span>
        Hi, <b>{palayaw}</b>!
      </span>
      {showLeaderboardLink && (
        <Link href="/leaderboard" className="font-bold text-ai hover:underline">
          🏆 Leaderboard
        </Link>
      )}
      <button onClick={signOut} className="min-h-10 text-mute hover:underline">
        Logout
      </button>
    </div>
  );
}

function PalayawForm() {
  const { user, savePalayaw, signOut } = useAuth();
  const suggestion = String(user?.user_metadata?.given_name ?? user?.user_metadata?.name ?? "").split(" ")[0].slice(0, 20);
  const [name, setName] = useState(suggestion);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError((await savePalayaw(name)) ?? "");
    setSaving(false);
  };

  return (
    <form onSubmit={submit} className="w-full rounded-2xl border border-line bg-card p-4">
      <AlissaSays>
        Welcome, kabayan! Anong <b>palayaw</b> ang ipapakita ko sa leaderboard? Makikita ito ng ibang users, kaya
        huwag gamitin ang buong pangalan mo kung ayaw mo.
      </AlissaSays>
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={20}
          placeholder="hal. JuanSaTokyo"
          aria-label="Palayaw"
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-bg px-3"
        />
        <button disabled={saving} className="min-h-11 rounded-xl bg-shu px-5 font-bold text-white disabled:opacity-50">
          {saving ? "Sine-save…" : "I-save"}
        </button>
      </div>
      {error && <p className="mt-2 text-sm font-bold text-shu">{error}</p>}
      <button type="button" onClick={signOut} className="mt-2 text-sm text-mute hover:underline">
        Logout
      </button>
    </form>
  );
}
