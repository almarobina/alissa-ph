import type { Metadata } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const mincho = Shippori_Mincho({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-mincho",
  preload: false,
});

const gothic = Zen_Kaku_Gothic_New({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-gothic",
  preload: false,
});

export const metadata: Metadata = {
  title: "Alissa PH",
  description: "Matuto ng wika bago umalis. Japanese na may paliwanag sa Tagalog: Hiragana, Katakana at conversation practice.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fil" className={`${mincho.variable} ${gothic.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
