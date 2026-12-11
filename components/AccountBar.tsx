"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { AlissaSays } from "./Alissa";
import { IconGoogle } from "./icons";

/** Maliit na login button o palayaw-chip para sa top bar. Nakatago kapag hindi naka-setup ang Supabase. */
export function AccountButton() {
  const { enabled, ready, user, palayaw, signIn } = useAuth();
  if (!ready || !enabled) return <span className="h-10 w-24" aria-hidden />;

  if (!user) {
    return (
      <button
        onClick={signIn}
        className="flex min-h-10 items-center gap-2 rounded-xl border border-line bg-card/80 px-3 text-sm font-bold transition hover:border-ai"
      >
        <IconGoogle />
        Mag-login
      </button>
    );
  }

  const name = palayaw || "Profile";
  return (
    <Link
      href="/profile"
      className="flex min-h-10 items-center gap-2 rounded-xl border border-line bg-card/80 py-1 pl-1 pr-3 text-sm font-bold transition hover:border-ai"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-shu text-white">{name.slice(0, 1).toUpperCase()}</span>
      <span className="max-w-24 truncate">{name}</span>
    </Link>
  );
}

/** Lumalabas sa ilalim ng top bar kapag naka-login na pero wala pang palayaw. */
export function PalayawPrompt() {
  const { user, palayaw } = useAuth();
  if (!user || palayaw !== null) return null;
  return (
    <div className="mx-auto max-w-2xl px-4 pt-4 sm:px-8">
      <PalayawForm />
    </div>
  );
}

export function PalayawForm() {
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
