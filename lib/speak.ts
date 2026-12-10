/**
 * Binibigkas ang text gamit ang Japanese voice ng device (libre, walang API).
 * Kung may `onEnd`, tatawagin ito nang isang beses pagkatapos magsalita
 * (may fallback na timer dahil minsan hindi nagfi-fire ang onend sa ilang browser).
 * Nagbabalik ng function para kanselahin ang `onEnd`.
 */
export function say(text: string, onEnd?: () => void): () => void {
  let called = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const finish = () => {
    if (called) return;
    called = true;
    if (timer) clearTimeout(timer);
    onEnd?.();
  };
  const cancel = () => {
    called = true;
    if (timer) clearTimeout(timer);
  };

  if (typeof window === "undefined" || !("speechSynthesis" in window) || !text) {
    if (onEnd && typeof window !== "undefined") timer = setTimeout(finish, 1500);
    return cancel;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP";
    u.rate = 0.8;
    if (onEnd) {
      u.onend = finish;
      u.onerror = finish;
      timer = setTimeout(finish, 2500 + [...text].length * 350);
    }
    window.speechSynthesis.speak(u);
  } catch {
    /* walang tunog sa device na ito */
    if (onEnd) timer = setTimeout(finish, 1500);
  }
  return cancel;
}

/** Ihinto ang kasalukuyang binibigkas. */
export function hush() {
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch {
    /* wala */
  }
}
