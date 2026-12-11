"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase";

export type XpSource = "usapan" | "quiz" | "salita" | "grammar" | "test";

type Auth = {
  /** true kapag naka-setup ang Supabase (may env vars). */
  enabled: boolean;
  /** true kapag tapos nang i-check kung naka-login. */
  ready: boolean;
  user: User | null;
  /** undefined = nilo-load pa, null = wala pang palayaw. */
  palayaw: string | null | undefined;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Nagbabalik ng error message, o null kapag ayos. */
  savePalayaw: (name: string) => Promise<string | null>;
  /** Nagbabalik ng XP na naibigay ng server, o null kapag hindi naka-login o pumalya. */
  addXp: (source: XpSource, ref: string, points: number) => Promise<number | null>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [sb, setSb] = useState<SupabaseClient | null>(null);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [palayaw, setPalayaw] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const client = getSupabase();
    setSb(client);
    if (!client) {
      setReady(true);
      return;
    }
    let alive = true;
    client.auth
      .getSession()
      .then(({ data }) => {
        if (!alive) return;
        setUser(data.session?.user ?? null);
        setReady(true);
      })
      .catch(() => alive && setReady(true));
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Kunin ang palayaw kapag nagbago ang user.
  useEffect(() => {
    if (!sb || !user) {
      setPalayaw(undefined);
      return;
    }
    let alive = true;
    setPalayaw(undefined);
    sb.from("profiles")
      .select("palayaw")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (alive) setPalayaw(error ? null : (data?.palayaw ?? null));
      });
    return () => {
      alive = false;
    };
  }, [sb, user]);

  const signIn = useCallback(async () => {
    if (!sb) return;
    try {
      await sb.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + window.location.pathname },
      });
    } catch {
      /* hindi natuloy ang login */
    }
  }, [sb]);

  const signOut = useCallback(async () => {
    if (!sb) return;
    try {
      await sb.auth.signOut();
    } catch {
      /* wala */
    }
    setUser(null);
  }, [sb]);

  const savePalayaw = useCallback(
    async (name: string) => {
      if (!sb || !user) return "Kailangan munang mag-login.";
      const clean = name.trim().replace(/\s+/g, " ");
      if (clean.length < 3 || clean.length > 20) return "Dapat 3 hanggang 20 letra ang palayaw.";
      if (!/^[\p{L}\p{N} _.-]+$/u.test(clean)) return "Letra, numero, space, _ . - lang ang puwede.";
      try {
        const { error } = await sb.from("profiles").upsert({ id: user.id, palayaw: clean });
        if (error) {
          if (error.code === "23505") return "May gumagamit na ng palayaw na iyan. Pumili ng iba.";
          console.error("savePalayaw:", error);
          return `Hindi na-save. Subukan ulit. (error ${error.code ?? "?"})`;
        }
        setPalayaw(clean);
        return null;
      } catch {
        return "Walang internet? Subukan ulit.";
      }
    },
    [sb, user]
  );

  const addXp = useCallback(
    async (source: XpSource, ref: string, points: number) => {
      if (!sb || !user || points <= 0) return null;
      try {
        const { data, error } = await sb.rpc("add_xp", { p_source: source, p_ref: ref, p_points: Math.round(points) });
        return error ? null : Number(data ?? 0);
      } catch {
        return null;
      }
    },
    [sb, user]
  );

  return (
    <AuthContext.Provider
      value={{ enabled: sb !== null, ready, user, palayaw, signIn, signOut, savePalayaw, addXp }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): Auth {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth() ay dapat nasa loob ng <AuthProvider>");
  return ctx;
}
