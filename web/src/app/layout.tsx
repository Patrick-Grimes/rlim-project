import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RLIM · Red Line Impact Report",
  description:
    "The Red Line is underway. Peer-reviewed Blue Line evidence paired with walkshed data around Charlotte's proposed CATS Red Line stations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sourceSans.variable} ${sourceSerif.variable} min-h-screen bg-[#FAFAFA] font-sans text-[#1E293B] antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm leading-relaxed text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              Red Line Impact Report (RLIM). Corridor exposure research for
              Charlotte&apos;s proposed Red Line.
            </p>
            <p className="text-slate-500">Davidson College · Data Science</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
