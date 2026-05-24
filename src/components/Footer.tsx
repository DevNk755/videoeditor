import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto glass-panel border-t border-white/5 relative z-10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent tracking-tight">
                Stream<span className="text-violet-400">Save</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The ultimate high-speed video and audio downloader. Save public content from YouTube, 
              Instagram, TikTok, and other platforms instantly in multiple qualities. Free, fast, and secure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  Home Downloader
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Disclaimer */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Legal Disclaimer
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              StreamSave only supports downloading of public, non-copyrighted media content. 
              We do not host or distribute any media files. Users are solely responsible for 
              compliance with copyright laws and respective platforms' terms of service. 
              We are not affiliated in any way with Google, YouTube, Meta, TikTok, or other listed platforms.
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} StreamSave. All rights reserved. Made for personal, offline archival.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="text-[10px] text-slate-600 bg-white/2 px-2.5 py-1 rounded border border-white/2">
              v1.0.0 (Stable)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
