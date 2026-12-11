"use client";

import { rowLabel, SECTIONS, type Script } from "@/data/kana";

type Props = { script: Script; selected: Set<number>; onChange: (next: Set<number>) => void };

const SHORT: Record<string, string> = { basic: "Pangunahin", dakuten: "Dakuten ゛゜", combo: "Combo ゃゅょ" };

export default function RowPicker({ script, selected, onChange }: Props) {
  const toggle = (r: number) => {
    const next = new Set(selected);
    if (next.has(r)) {
      if (next.size > 1) next.delete(r); // laging may kahit isang hanay
    } else next.add(r);
    onChange(next);
  };

  const toggleSection = (rows: number[]) => {
    const allOn = rows.every((r) => selected.has(r));
    const next = new Set(selected);
    if (allOn) {
      rows.forEach((r) => next.delete(r));
      if (next.size === 0) next.add(rows[0]); // laging may kahit isang hanay
    } else rows.forEach((r) => next.add(r));
    onChange(next);
  };

  return (
    <div className="mb-4 space-y-3">
      {SECTIONS.map((sec) => {
        const rows = Array.from({ length: sec.rows[1] - sec.rows[0] }, (_, i) => sec.rows[0] + i);
        const allOn = rows.every((r) => selected.has(r));
        return (
          <div key={sec.id}>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-mute">{SHORT[sec.id]}</span>
              <button onClick={() => toggleSection(rows)} className="text-xs font-bold text-ai hover:underline">
                {allOn ? "Alisin lahat" : "Piliin lahat"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {rows.map((r) => (
                <button
                  key={r}
                  onClick={() => toggle(r)}
                  aria-pressed={selected.has(r)}
                  className={`min-h-10 rounded-full border px-3 font-jp ${
                    selected.has(r) ? "border-ai bg-ai text-bg" : "border-line bg-card"
                  }`}
                >
                  {rowLabel(script, r)}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
