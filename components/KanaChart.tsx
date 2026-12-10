"use client";

import { useState } from "react";
import { GRID, type Script } from "@/data/kana";
import { say } from "@/lib/speak";

export default function KanaChart({ script, known }: { script: Script; known: Set<string> }) {
  const grid = GRID[script];
  const [sel, setSel] = useState<number | null>(null);
  const g = sel !== null ? grid[sel] : null;

  return (
    <div>
      <p className="mb-4 text-mute">
        Pindutin ang letra para marinig ang tunog at makita ang halimbawang salita. Ang berdeng tuldok ay kabisado mo na.
      </p>

      <div className="grid grid-cols-5 gap-2">
        {grid.map((c, i) =>
          c ? (
            <button
              key={i}
              onClick={() => {
                setSel(i);
                say(c[0]);
              }}
              className={`relative min-h-[84px] rounded-xl border bg-card px-1 pb-2 pt-2.5 text-center transition hover:-translate-y-0.5 hover:border-ai ${
                sel === i ? "border-shu" : "border-line"
              }`}
            >
              {known.has(c[0]) && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-ok" />}
              <span className="block font-jp text-[clamp(30px,7vw,42px)] leading-tight">{c[0]}</span>
              <span className="text-sm text-mute">{c[1]}</span>
            </button>
          ) : (
            <div key={i} aria-hidden />
          )
        )}
      </div>

      <div className="mt-4 min-h-16 rounded-xl border border-l-4 border-line border-l-shu bg-card px-4 py-3">
        {g ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-jp text-3xl text-shu">{g[0]}</span>
            <b>{g[1]}</b>
            {g[2] ? (
              <>
                <span>
                  Halimbawa: <span className="font-jp">{g[2]}</span> ({g[3]}) = {g[4]}
                </span>
                <button onClick={() => say(g[2])} className="rounded-full border border-line px-3 py-1" aria-label="Pakinggan ang salita">
                  🔊
                </button>
              </>
            ) : (
              <span className="text-mute">{g[4]}</span>
            )}
          </div>
        ) : (
          <span className="text-mute">Pumili ng letra sa itaas.</span>
        )}
      </div>
    </div>
  );
}
