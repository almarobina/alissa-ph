"use client";

import { useCallback, useEffect, useState } from "react";

/** Listahan ng kabisado na (letra o salita), naka-save sa localStorage. Hal. useKnown("hiragana"), useKnown("salita"). */
export function useKnown(name: string) {
  const key = `known-${name}`;
  const [known, setKnown] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      setKnown(new Set(JSON.parse(localStorage.getItem(key) || "[]")));
    } catch {
      setKnown(new Set());
    }
  }, [key]);

  const mark = useCallback(
    (k: string, isKnown: boolean) => {
      setKnown((prev) => {
        const next = new Set(prev);
        if (isKnown) next.add(k);
        else next.delete(k);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {
          /* private mode o puno ang storage */
        }
        return next;
      });
    },
    [key]
  );

  return { known, mark };
}
