import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Topbar } from "@/components/topbar";
import { DemoBanner } from "@/components/demo-banner";
import { ModalsRoot } from "@/components/modals/modals-root";
import { Toast } from "@/components/ui/toast";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reservly — Live demo · Court booking that just works.",
  description:
    "See what your venue's booking site looks like, powered by Reservly. GCash, Maya, card — no double-bookings, no Messenger threads.",
};

// Prevent FOUC on theme — runs before React hydration
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('reservly-theme');
    var theme = 'light';
    if (stored) {
      var parsed = JSON.parse(stored);
      if (parsed && parsed.state && parsed.state.theme) theme = parsed.state.theme;
    }
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <DemoBanner />
        <Topbar />
        {children}
        <ModalsRoot />
        <Toast />
      </body>
    </html>
  );
}
