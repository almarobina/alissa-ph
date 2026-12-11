import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import AppShell from "@/components/AppShell";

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

export const viewport: Viewport = {
  themeColor: "#0a1324",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fil" className={`${mincho.variable} ${gothic.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
