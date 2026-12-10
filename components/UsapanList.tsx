"use client";

import Link from "next/link";
import { useState } from "react";
import { GRUPO, USAPAN } from "@/data/usapan";
import UsapanPractice from "./UsapanPractice";
import { AlissaSays } from "./Alissa";
import AccountBar from "./AccountBar";

export default function UsapanList() {
  const [selected, setSelected] = useState<string | null>(null);
  const usapan = USAPAN.find((u) => u.id === selected);

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-bold text-ai hover:underline">← Lahat ng aralin</Link>
        {!usapan && <AccountBar />}
      </div>

      {usapan ? (
        <div className="mt-3">
          <UsapanPractice key={usapan.id} usapan={usapan} onBack={() => setSelected(null)} />
        </div>
      ) : (
        <>
          <header className="mt-3 flex items-center gap-3">
            <div className="grid h-14 w-14 -rotate-3 place-items-center rounded-xl bg-shu font-jp text-3xl text-white shadow-[0_3px_0_#a82d1b]">
              話
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Usapan</h1>
              <p className="text-sm text-mute">Mag-ensayo magsalita: babasahin ng app ang kausap, ikaw ang sasagot.</p>
            </div>
          </header>

          <AlissaSays className="mt-5">
            Dito tayo mag-eensayo magsalita! Ako ang magbabasa ng linya ng kausap mo. Kapag ikaw na, pindutin ang{" "}
            <b>🎤 Magsalita</b> at basahin nang malakas ang linya mo. Gamitin ang Chrome at i-allow ang mikropono, ha?
          </AlissaSays>

          {GRUPO.map((g) => {
            const list = USAPAN.filter((u) => u.grupo === g.id);
            if (list.length === 0) return null;
            return (
              <section key={g.id} className="mt-7">
                <h2 className="border-b-2 border-line pb-1.5 text-xl font-bold">
                  {g.title} <span className="text-sm font-normal text-mute">· {list.length}</span>
                </h2>
                <p className="mt-1 text-sm text-mute">{g.desc}</p>
                <div className="mt-3 grid gap-3">
                  {list.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => setSelected(u.id)}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-ai sm:p-5"
                    >
                      <span className="font-jp text-4xl leading-none text-shu sm:text-5xl">{u.icon}</span>
                      <span className="flex-1">
                        <span className="block text-lg font-bold sm:text-xl">{u.title}</span>
                        <span className="block text-sm text-mute">{u.desc}</span>
                        <span className="mt-1 block text-xs text-mute">
                          {u.lines.filter((l) => l.who === "ikaw").length} linya mo · kausap: {u.kausap}
                        </span>
                      </span>
                      <span className="hidden font-bold text-ai group-hover:underline sm:inline">Simulan →</span>
                      <span className="font-bold text-ai sm:hidden" aria-hidden>→</span>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}
    </main>
  );
}
