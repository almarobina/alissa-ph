"use client";

import { ROW_COUNT, rowLabel, type Script } from "@/data/kana";

type Props = { script: Script; selected: Set<number>; onChange: (next: Set<number>) => void };

export default function RowPicker({ script, selected, onChange }: Props) {
  const toggle = (r: number) => {
    const next = new Set(selected);
    if (next.has(r)) {
      if (next.size > 1) next.delete(r); // laging may kahit isang hanay
    } else next.add(r);
    onChange(next);
  };

  return (
    <div className="mb-4 flex flex-wrap gap-1.5">
      {Array.from({ length: ROW_COUNT }, (_, r) => (
        <button
          key={r}
          onClick={() => toggle(r)}
          className={`min-h-10 rounded-full border px-3.5 font-jp ${
            selected.has(r) ? "border-ai bg-ai text-bg" : "border-line bg-card"
          }`}
        >
          {rowLabel(script, r)} hanay
        </button>
      ))}
    </div>
  );
}
