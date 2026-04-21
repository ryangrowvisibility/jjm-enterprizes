import type { Metadata } from "next";
import { DM_Serif_Display, Nunito, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const body = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "JJM Enterprizes — Patterson's Most Trusted Handyman",
  description:
    "Jesse Torres is Patterson's most trusted handyman. Window repair, banister installation, TV mounting, fence repair, tree services. 25 five-star reviews. Fixes instead of replacing — and saves you money.",
  openGraph: {
    title: "JJM Enterprizes — Jesse Torres · Patterson Handyman",
    description:
      "The handyman who fixes instead of replaces. 25 five-star reviews. Patterson, CA.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-paper text-ink">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
