"use client";

import { useState } from "react";

// Platform icons as custom raw SVGs
const PLATFORMS = [
  {
    name: "YouTube",
    color: "hover:border-red-500/30 hover:shadow-red-500/10",
    textColor: "text-red-500",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    color: "hover:border-pink-500/30 hover:shadow-pink-500/10",
    textColor: "text-pink-500",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    color: "hover:border-cyan-400/30 hover:shadow-cyan-400/10",
    textColor: "text-teal-400",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.03 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.92-1.88 2.63-5.31 3.74-8.38 2.85-2.9-.83-5.07-3.42-5.27-6.5-.2-3.29 1.72-6.52 4.88-7.53.86-.28 1.76-.36 2.66-.3v4.06c-.53-.02-1.07.04-1.57.21-1.36.44-2.33 1.8-2.22 3.22.1 1.46 1.2 2.69 2.66 2.8 1.34.1 2.61-.71 2.99-2 .14-.49.17-1 .16-1.51V.02z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    color: "hover:border-blue-600/30 hover:shadow-blue-600/10",
    textColor: "text-blue-500",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    color: "hover:border-slate-400/30 hover:shadow-slate-400/10",
    textColor: "text-slate-300",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Vimeo",
    color: "hover:border-blue-400/30 hover:shadow-blue-400/10",
    textColor: "text-blue-400",
    svg: (
      <svg className="w-5 h-5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.396 7.15c-.088 1.962-1.455 4.646-4.103 8.05-2.748 3.535-5.076 5.305-6.985 5.305-1.187 0-2.188-1.1-3.003-3.3l-1.628-5.96c-.615-2.25-1.275-3.376-1.982-3.376-.153 0-.687.323-1.6.972L2.01 7.575c1.115-.975 2.226-1.95 3.328-2.925 1.537-1.35 2.684-2.05 3.443-2.1 1.776-.118 2.875.987 3.3 3.313.463 2.54 0.776 4.125 0.938 4.75.363 1.95.738 2.925 1.125 2.925.3 0 .762-.487 1.388-1.462.613-.975.95-1.712.987-2.213.088-1.25-.338-1.875-1.275-1.875-.438 0-.888.1-1.35.3 1.05-3.412 3.05-5.062 6.012-4.95 2.2.088 3.25 1.488 3.125 4.213z" />
      </svg>
    ),
  }
];

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<any | null>(null);

  // Download settings
  const [downloadType, setDownloadType] = useState<"video" | "audio">("video");
  const [quality, setQuality] = useState("720");
  const [downloading, setDownloading] = useState(false);
  const [downloadStep, setDownloadStep] = useState(0); // 0 = idle, 1 = starting, 2 = converting/merging, 3 = streaming
  const [downloadResult, setDownloadResult] = useState<any | null>(null);

  const formatDuration = (seconds: number | undefined) => {
    if (seconds === undefined || seconds === null) return "Unknown";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text);
    } catch (_) {
      alert("Clipboard access denied. Please paste the URL manually.");
    }
  };

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError(null);
    setMetadata(null);
    setDownloadResult(null);

    try {
      const res = await fetch("/api/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (data.status === "error") {
        setError(data.message || "Failed to fetch metadata. Please try again.");
      } else {
        setMetadata(data);
        // Reset quality based on maximum height available
        const maxH = data.max_height || 720;
        if (maxH >= 1080) setQuality("1080");
        else if (maxH >= 720) setQuality("720");
        else if (maxH >= 480) setQuality("480");
        else setQuality("360");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to connect to backend service. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!metadata) return;

    setDownloading(true);
    setDownloadStep(1);
    setDownloadResult(null);

    // Simulate steps of rendering progress text beautifully
    const stepsTimer = setInterval(() => {
      setDownloadStep((prev) => {
        if (prev < 2) return prev + 1;
        return prev;
      });
    }, 4500);

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: metadata.original_url,
          type: downloadType,
          quality: quality,
        }),
      });

      const data = await res.json();
      clearInterval(stepsTimer);

      if (data.status === "error") {
        setError(data.message || "An error occurred during downloading.");
        setDownloading(false);
      } else {
        setDownloadStep(3);
        setDownloadResult(data);
        
        // Auto trigger browser download
        const hiddenLink = document.createElement("a");
        hiddenLink.href = data.download_url;
        hiddenLink.setAttribute("download", data.filename);
        document.body.appendChild(hiddenLink);
        hiddenLink.click();
        document.body.removeChild(hiddenLink);

        setTimeout(() => {
          setDownloading(false);
          setDownloadStep(0);
        }, 1500);
      }
    } catch (err) {
      clearInterval(stepsTimer);
      console.error(err);
      setError("A server connection issue interrupted your download.");
      setDownloading(false);
    }
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto relative z-10 w-full">
      {/* Hero Section */}
      <div className="text-center mb-10 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-violet-400 bg-clip-text text-transparent mb-4">
          Download High-Quality Online Media
        </h1>
        <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Instantly save online videos, shorts, reels, and extract crystal-clear MP3 
          audio files from your favorite websites with a single click.
        </p>
      </div>

      {/* Main Downloader Panel */}
      <div className="w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5 relative mb-12">
        <form onSubmit={handleFetch} className="space-y-4">
          <div className="relative flex items-center">
            {/* Input URL */}
            <input
              type="text"
              placeholder="Paste public video or audio URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full pl-4 pr-24 py-4 rounded-2xl text-white placeholder-slate-500 glass-input font-medium text-sm sm:text-base outline-none focus:outline-none"
              disabled={loading || downloading}
            />
            {/* Action Buttons inside Input */}
            <div className="absolute right-2 flex items-center space-x-1.5">
              {url ? (
                <button
                  type="button"
                  onClick={() => setUrl("")}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors duration-200"
                  title="Clear input"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePaste}
                  className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-200"
                  title="Paste from clipboard"
                >
                  Paste
                </button>
              )}
              <button
                type="submit"
                disabled={!url.trim() || loading || downloading}
                className="bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 shadow-md shadow-violet-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <span>Fetch</span>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Dynamic State Feedback */}
        <div className="mt-6">
          {/* Loader */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <div className="w-10 h-10 rounded-full border-t-2 border-r-2 border-violet-500 animate-spin" />
              <p className="text-sm font-semibold text-slate-300">Connecting to platform...</p>
              <p className="text-xs text-slate-500">Retrieving titles, durations and quality options</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-xl border border-red-500/10 bg-red-500/5 flex items-start space-x-3 mb-4 animate-fade-in">
              <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h4 className="text-sm font-bold text-red-400">Download Blocked or Error Occurred</h4>
                <p className="text-xs text-red-500/80 leading-relaxed mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Downloading Progress Frame */}
          {downloading && (
            <div className="flex flex-col items-center justify-center py-10 space-y-4 glass-card border border-white/5 rounded-2xl p-6 animate-pulse-slow">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                <div className="absolute inset-0 rounded-full border-4 border-t-violet-500 border-r-cyan-400 animate-spin" />
                <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <div className="text-center space-y-1.5">
                <h4 className="text-base font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {downloadStep === 1 && "Starting download stream..."}
                  {downloadStep === 2 && "Processing & merging video containers..."}
                  {downloadStep === 3 && "Finalizing & sending file..."}
                </h4>
                <p className="text-xs text-slate-500">
                  {downloadStep === 1 && "Connecting and retrieving raw media chunks."}
                  {downloadStep === 2 && "FFmpeg is compiling high-definition formats."}
                  {downloadStep === 3 && "Complete! Your browser is initiating the download."}
                </p>
              </div>
            </div>
          )}

          {/* Metadata Preview and Options Card */}
          {metadata && !downloading && (
            <div className="glass-card border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row gap-5 animate-fade-in relative z-10">
              {/* Thumbnail Area */}
              <div className="w-full md:w-44 shrink-0 relative aspect-video md:aspect-square rounded-xl overflow-hidden bg-slate-900 border border-white/5">
                {metadata.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={metadata.thumbnail}
                    alt={metadata.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                    </svg>
                  </div>
                )}
                {/* Platform Badge on Thumbnail */}
                <div className="absolute top-2 left-2 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-black/60 backdrop-blur-md text-white border border-white/10 uppercase tracking-wider">
                  {metadata.platform}
                </div>
                {/* Duration Badge */}
                {metadata.duration && (
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 text-xs font-semibold rounded bg-black/75 text-white">
                    {formatDuration(metadata.duration)}
                  </div>
                )}
              </div>

              {/* Selection Content Area */}
              <div className="flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
                    {metadata.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed break-all max-w-md">
                    Source: {metadata.original_url}
                  </p>
                </div>

                {/* Formats Tabs */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 border-b border-white/5 pb-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadType("video");
                        // Automatically set video quality
                        const maxH = metadata.max_height || 720;
                        if (maxH >= 1080) setQuality("1080");
                        else if (maxH >= 720) setQuality("720");
                        else setQuality("480");
                      }}
                      className={`text-xs font-semibold py-1 px-3 rounded-lg border transition-all duration-200 ${
                        downloadType === "video"
                          ? "bg-violet-500/10 border-violet-500/20 text-violet-400"
                          : "border-transparent text-slate-400 hover:text-white"
                      }`}
                    >
                      Video Options
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadType("audio");
                        setQuality("mp3");
                      }}
                      className={`text-xs font-semibold py-1 px-3 rounded-lg border transition-all duration-200 ${
                        downloadType === "audio"
                          ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                          : "border-transparent text-slate-400 hover:text-white"
                      }`}
                    >
                      Audio Extract (MP3)
                    </button>
                  </div>

                  {/* Options Selector Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {downloadType === "video" ? (
                      <>
                        {/* 1080p */}
                        {metadata.max_height >= 1080 && (
                          <button
                            type="button"
                            onClick={() => setQuality("1080")}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-200 ${
                              quality === "1080"
                                ? "bg-violet-600/15 border-violet-500/50 text-white"
                                : "glass-input border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            <span className="text-xs font-bold">1080p (Full HD)</span>
                            <span className="text-[10px] text-slate-500 mt-0.5">MP4 Format</span>
                          </button>
                        )}
                        {/* 720p */}
                        {metadata.max_height >= 720 && (
                          <button
                            type="button"
                            onClick={() => setQuality("720")}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-200 ${
                              quality === "720"
                                ? "bg-violet-600/15 border-violet-500/50 text-white"
                                : "glass-input border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            <span className="text-xs font-bold">720p (HD)</span>
                            <span className="text-[10px] text-slate-500 mt-0.5">MP4 Format</span>
                          </button>
                        )}
                        {/* 480p */}
                        {metadata.max_height >= 480 && (
                          <button
                            type="button"
                            onClick={() => setQuality("480")}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-200 ${
                              quality === "480"
                                ? "bg-violet-600/15 border-violet-500/50 text-white"
                                : "glass-input border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            <span className="text-xs font-bold">480p (Standard)</span>
                            <span className="text-[10px] text-slate-500 mt-0.5">MP4 Format</span>
                          </button>
                        )}
                        {/* 360p */}
                        <button
                          type="button"
                          onClick={() => setQuality("360")}
                          className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-200 ${
                            quality === "360"
                              ? "bg-violet-600/15 border-violet-500/50 text-white"
                              : "glass-input border-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          <span className="text-xs font-bold">360p (Medium)</span>
                          <span className="text-[10px] text-slate-500 mt-0.5">MP4 Format</span>
                        </button>
                      </>
                    ) : (
                      <>
                        {/* MP3 */}
                        <button
                          type="button"
                          onClick={() => setQuality("mp3")}
                          className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all duration-200 ${
                            quality === "mp3"
                              ? "bg-cyan-600/15 border-cyan-500/50 text-white"
                              : "glass-input border-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          <span className="text-xs font-bold">MP3 Track</span>
                          <span className="text-[10px] text-slate-500 mt-0.5">192kbps Quality</span>
                        </button>
                        {/* M4A */}
                        <button
                          type="button"
                          onClick={() => setQuality("m4a")}
                          className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all duration-200 ${
                            quality === "m4a"
                              ? "bg-cyan-600/15 border-cyan-500/50 text-white"
                              : "glass-input border-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          <span className="text-xs font-bold">M4A Container</span>
                          <span className="text-[10px] text-slate-500 mt-0.5">Compressed Audio</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Confirm Download Button */}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 flex items-center justify-center space-x-2"
                >
                  <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download file</span>
                </button>
              </div>
            </div>
          )}

          {/* Download Complete Alert */}
          {downloadResult && !downloading && (
            <div className="p-4 rounded-xl border border-green-500/10 bg-green-500/5 flex items-start space-x-3 mb-4 animate-fade-in">
              <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="text-sm font-bold text-green-400">Download complete!</h4>
                <p className="text-xs text-green-500/80 leading-relaxed mt-1">
                  Your download has been compiled and served. Enjoy viewing offline! 
                  The file will be cleared from workspace cache in 3 minutes.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Supported Platforms Glowing Badges */}
      <div className="w-full max-w-2xl text-center space-y-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Supported platforms & sites
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className={`flex items-center justify-center py-2 px-1 rounded-xl glass-card border border-white/2 hover:scale-105 transition-all duration-300 cursor-default ${platform.color} group`}
            >
              <div className={`${platform.textColor} group-hover:scale-110 transition-transform duration-300`}>
                {platform.svg}
              </div>
              <span className="text-[10px] font-bold text-slate-400 group-hover:text-white transition-colors duration-200">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
