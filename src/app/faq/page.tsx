"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "What is StreamSave and how does it work?",
    answer: "StreamSave is a high-speed, web-based media downloader. It allows you to paste the URL of any public video or audio from supported sites (like YouTube, Instagram, TikTok) and instantly process and download it. The app fetches available streams on our backend, merges high-quality video and audio if necessary, and downloads the finalized files directly to your device.",
  },
  {
    question: "What platforms are currently supported?",
    answer: "We support major streaming and social media platforms including YouTube (including Shorts), Instagram (Reels & Posts), TikTok, Facebook, Twitter/X, and Vimeo. We are continually adding support for more sites based on user demand.",
  },
  {
    question: "Is StreamSave free to use? Are there limits?",
    answer: "Yes, StreamSave is 100% free to use. There are no registration forms, no subscription fees, and no hidden payloads. You can download as many videos as you'd like. We maintain rate limits solely to prevent server abuse.",
  },
  {
    question: "Can I download videos on my iPhone or Android device?",
    answer: "Absolutely! StreamSave is designed as a mobile-first responsive web app. It is fully compatible with iPhones, iPads, Android phones, and tablets. On iOS devices, the downloaded media will be saved directly to your Files app, where you can play it offline or share it.",
  },
  {
    question: "Why do high-quality YouTube downloads take longer to start?",
    answer: "YouTube hosts 1080p and higher resolution videos by separating the video stream and the audio stream. In order to download a high-definition 1080p file, StreamSave must download both streams independently and merge them on our backend using FFmpeg. This merging process takes a few extra seconds, but ensures you get the highest possible quality in a single playable file.",
  },
  {
    question: "Is downloading videos legal?",
    answer: "StreamSave is intended solely for downloading public, non-copyrighted content, or files for personal, educational, or offline archival use. You must not download copyrighted materials without the explicit permission of the owner. We block DRM-protected content and respect intellectual property rights. Please refer to our Terms of Service for more details.",
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-start px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto w-full relative z-10">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-violet-400 bg-clip-text text-transparent mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Have questions about using StreamSave? Find answers about platform capabilities, 
          speeds, formats, and mobile compatibility here.
        </p>
      </div>

      <div className="w-full space-y-4">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="glass-panel rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base text-white hover:bg-white/2 transition-colors duration-200"
              >
                <span>{item.question}</span>
                <span className={`ml-4 shrink-0 transition-transform duration-300 text-violet-400 ${isOpen ? "rotate-180" : ""}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-60 border-t border-white/5 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-5 text-sm text-slate-400 leading-relaxed bg-black/10">
                  {item.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
