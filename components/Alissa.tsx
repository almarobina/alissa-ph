import Image from "next/image";

/** Si Alissa: ang mascot at gabay ng app. */
export const MASCOT = "Alissa";

/** Bilog na mukha ni Alissa. */
export function AlissaAvatar({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/alissa/alissa-mukha.webp"
      alt={MASCOT}
      width={size}
      height={size}
      className={`flex-none rounded-full bg-white ring-2 ring-line ${className}`}
    />
  );
}

/** Buong larawan ni Alissa. Kumukupas ang gilid para bumagay sa light at dark mode. */
export function AlissaFull({ size = 200, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/alissa/alissa.webp"
      alt={`${MASCOT}, ang gabay mo`}
      width={size}
      height={size}
      priority
      className={`[mask-image:radial-gradient(closest-side,black_78%,transparent)] ${className}`}
    />
  );
}

/** Speech bubble ni Alissa: siya ang nagtuturo at nagbibigay ng feedback. */
export function AlissaSays({
  children,
  tone = "normal",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "normal" | "ok" | "bad";
  className?: string;
}) {
  const bubble =
    tone === "ok" ? "border-ok bg-okbg" : tone === "bad" ? "border-shu/40 bg-badbg" : "border-line bg-card";
  return (
    <div className={`flex items-end gap-2.5 text-left ${className}`}>
      <AlissaAvatar />
      <div className="min-w-0 flex-1">
        <span className="mb-1 block px-1 text-xs font-bold text-mute">{MASCOT}</span>
        <div className={`rounded-2xl rounded-bl-sm border px-4 py-3 text-[15px] leading-relaxed ${bubble}`}>{children}</div>
      </div>
    </div>
  );
}
