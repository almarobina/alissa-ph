"use client";

import { useEffect, useState } from "react";
import { kanaList, shuffle, type Kana, type Script } from "@/data/kana";
import { say } from "@/lib/speak";
import RowPicker from "./RowPicker";

type Props = { script: Script; known: Set<string>; mark: (k: string, isKnown: boolean) => void };

export default function Flashcards({ script, known, mark }: Props) {
  const [rows, setRows] = useState<Set<number>>(new Set([0, 1]));
  const [deck, setDeck] = useState<Kana[]>([]);
  const [cur, setCur] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Bagong deck kapag nagbago ang napiling hanay. Nauuna ang hindi pa kabisado.
  useEffect(() => {
    const pool = kanaList(script).filter((x) => rows.has(x.row));
    setDeck([...shuffle(pool.filter((x) => !known.has(x.k))), ...shuffle(pool.filter((x) => known.has(x.k)))]);
    setCur(0);
    setFlipped(false);
    // sinadyang hindi isama ang `known` para hindi mag-reshuffle tuwing may minarkahan
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, script]);

  const card = deck[cur];
  if (!card) return <RowPicker script={script} selected={rows} onChange={setRows} />;

  const next = () => {
    setFlipped(false);
    setCur((c) => (c + 1) % deck.length);
  };

  const again = () => {
    mark(card.k, false);
    setFlipped(false);
    setDeck((d) => [...d.filter((_, i) => i !== cur), card]); // ibalik sa hulihan
    if (cur >= deck.length - 1) setCur(0);
  };

  const left = deck.filter((x) => !known.has(x.k)).length;

  return (
    <div>
      <p className="mb-4 text-mute">Piliin ang mga hanay na gusto mong aralin. Pindutin ang card para baliktarin.</p>
      <RowPicker script={script} selected={rows} onChange={setRows} />

      <div className="perspective mx-auto max-w-[420px]">
        <button
          onClick={() => {
            setFlipped((f) => !f);
            if (!flipped) say(card.k);
          }}
          aria-label="Baliktarin ang card"
          className={`flipcard relative block aspect-[4/3] w-full ${flipped ? "flipped" : ""}`}
        >
          <div className="face absolute inset-0 grid place-content-center rounded-2xl border border-line bg-card shadow-lg">
            <span className="font-jp text-[clamp(96px,26vw,150px)] leading-none">{card.k}</span>
          </div>
          <div className="face face-back absolute inset-0 grid place-content-center gap-1 rounded-2xl border border-t-[6px] border-line border-t-shu bg-card p-4 text-center shadow-lg">
            <span className="text-5xl font-bold text-shu">{card.r}</span>
            {card.w && <span className="mt-2 font-jp text-xl">{card.w} ({card.wr})</span>}
            <span className="text-mute">{card.m}</span>
          </div>
        </button>
      </div>

      <p className="my-3 text-center text-mute">
        Card {cur + 1} sa {deck.length} · {left} pa ang hindi kabisado
      </p>

      <div className="flex flex-wrap justify-center gap-2.5">
        <button onClick={() => say(card.k)} className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold">🔊 Pakinggan</button>
        <button onClick={again} className="min-h-12 rounded-xl border border-line bg-card px-5 font-bold">Ulitin pa</button>
        <button
          onClick={() => {
            mark(card.k, true);
            next();
          }}
          className="min-h-12 rounded-xl bg-ok px-5 font-bold text-white"
        >
          Alam ko na
        </button>
      </div>
    </div>
  );
}
