"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Wala pa sa TypeScript DOM types ang Web Speech API recognition, kaya maliit na type dito.
type RecAlt = { transcript: string };
type RecEvent = { results: ArrayLike<ArrayLike<RecAlt>> };
type RecErrorEvent = { error: string };
type Rec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((e: RecEvent) => void) | null;
  onerror: ((e: RecErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecCtor = new () => Rec;

function getCtor(): RecCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Pakikinig sa boses ng user gamit ang SpeechRecognition (ja-JP). */
export function useSpeechRecognition() {
  // null = hindi pa alam (habang nagre-render sa server)
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const recRef = useRef<Rec | null>(null);

  useEffect(() => {
    setSupported(getCtor() !== null);
    return () => {
      try {
        recRef.current?.abort();
      } catch {
        /* wala */
      }
    };
  }, []);

  const listen = useCallback((onResult: (alts: string[]) => void, onError: (code: string) => void) => {
    const Ctor = getCtor();
    if (!Ctor) {
      onError("not-supported");
      return;
    }
    let handled = false;
    try {
      recRef.current?.abort();
      const rec = new Ctor();
      rec.lang = "ja-JP";
      rec.interimResults = false;
      rec.continuous = false;
      rec.maxAlternatives = 5;
      rec.onresult = (e) => {
        if (handled) return;
        handled = true;
        const first = e.results[0];
        const alts: string[] = [];
        for (let i = 0; i < (first?.length ?? 0); i++) alts.push(first[i].transcript);
        onResult(alts);
      };
      rec.onerror = (e) => {
        if (handled) return;
        handled = true;
        onError(e.error);
      };
      rec.onend = () => {
        setListening(false);
        recRef.current = null;
        if (!handled) {
          handled = true;
          onError("no-speech");
        }
      };
      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
      if (!handled) {
        handled = true;
        onError("start-failed");
      }
    }
  }, []);

  const stop = useCallback(() => {
    try {
      recRef.current?.stop();
    } catch {
      /* wala */
    }
  }, []);

  return { supported, listening, listen, stop };
}
