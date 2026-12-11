"use client";

import { useEffect, useState } from "react";
import { PROGRESS_TOTAL, readProgress, type ProgressId } from "@/lib/progress";

/** Maliit na progress bar sa home card. Walang ipinapakita hangga't 0 pa. */
export default function CardProgress({ id, label }: { id: ProgressId; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => setN(readProgress(id)), [id]);
  const total = PROGRESS_TOTAL[id];
  if (!n) return <div className="mt-3 h-5" aria-hidden />;
  const pct = Math.min(n / total, 1) * 100;
  return (
    <div className="mt-3" title={`${n}/${total} ${label}`}>
      <div className="flex justify-between text-[11px] font-bold text-mute">
        <span>{label}</span>
        <span>
          {n}/{total}
        </span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-gradient-to-r from-gold to-shu" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
