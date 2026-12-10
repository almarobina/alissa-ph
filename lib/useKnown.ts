"use client";

import { useCallback, useEffect, useState } from "react";
import type { Script } from "@/data/kana";

/** Listahan ng mga letrang kabisado na, naka-save sa localStorage. */
export function useKnown(script: Script) {
  const key = `known-${script}`;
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
