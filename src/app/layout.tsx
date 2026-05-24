import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "StreamSave - Online Video & Audio Downloader",
  description: "Download online videos, reels, shorts, and extract MP3 audio from YouTube, Instagram, TikTok, Facebook, Twitter/X, and Vimeo for free. Mobile responsive, high-speed, and secure.",
  keywords: "video downloader, download reels, download youtube shorts, instagram downloader, tiktok video download, extract mp3, save vimeo, facebook downloader",
  authors: [{ name: "StreamSave Developer Team" }],
  openGraph: {
    title: "StreamSave - Online Video & Audio Downloader",
    description: "Fast, secure, and beautiful online video downloader. Supports YouTube, Instagram Reels, TikTok, and more.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col relative antialiased selection:bg-violet-500/30 selection:text-white">
        {/* Glow ambient spots */}
        <div className="ambient-glow-1" />
        <div className="ambient-glow-2" />

        {/* Global Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col justify-start relative z-10 w-full">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
