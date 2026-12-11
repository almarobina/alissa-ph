"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AccountButton, PalayawPrompt } from "./AccountBar";
import { AlissaAvatar } from "./Alissa";
import { IconChat, IconHome, IconPlane, IconTrophy, IconUser } from "./icons";

const NAV = [
  { href: "/", label: "Home", Icon: IconHome, match: (p: string) => p === "/" },
  { href: "/japanese/usapan", label: "Usapan", Icon: IconChat, match: (p: string) => p.startsWith("/japanese/usapan") },
  { href: "/japanese/mock-test", label: "Alis Na!", Icon: IconPlane, match: (p: string) => p.startsWith("/japanese/mock-test"), big: true },
  { href: "/leaderboard", label: "Ranking", Icon: IconTrophy, match: (p: string) => p.startsWith("/leaderboard") },
  { href: "/profile", label: "Profile", Icon: IconUser, match: (p: string) => p.startsWith("/profile") },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? "/";

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <AlissaAvatar size={36} />
            <span className="text-lg font-bold tracking-tight">
              Alissa <span className="text-shu">PH</span> <span aria-hidden>✈️</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 sm:flex" aria-label="Pangunahing menu">
            {NAV.slice(1).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition hover:text-ink ${
                  n.match(path) ? "text-shu" : "text-mute"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <AccountButton />
        </div>
      </header>

      <PalayawPrompt />

      <div className="pb-28 sm:pb-10">{children}</div>

      <nav
        aria-label="Menu sa ibaba"
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line/70 bg-bg/90 backdrop-blur-md sm:hidden"
      >
        <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
          {NAV.map(({ href, label, Icon, match, big }) => {
            const active = match(path);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition ${
                    active ? "text-shu" : "text-mute hover:text-ink"
                  }`}
                >
                  {big ? (
                    <span
                      className={`-mt-6 grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg ring-4 ring-bg transition ${
                        active ? "bg-shu shadow-shu/40" : "bg-gradient-to-br from-shu to-[#ff9a5c] shadow-shu/30"
                      }`}
                    >
                      <Icon className="h-6 w-6 -rotate-12" />
                    </span>
                  ) : (
                    <Icon className={`h-6 w-6 ${active ? "scale-110" : ""} transition`} />
                  )}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
