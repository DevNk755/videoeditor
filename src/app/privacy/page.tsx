export default function PrivacyPolicy() {
  return (
    <div className="flex-grow flex flex-col items-center justify-start px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto w-full relative z-10">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-violet-400 bg-clip-text text-transparent mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-widest">
          Last Updated: May 2026
        </p>
      </div>

      <div className="w-full glass-panel rounded-3xl p-6 sm:p-10 border border-white/5 space-y-8 text-sm sm:text-base text-slate-300 leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-cyan-400 mr-2.5 inline-block" />
            1. Zero-Retention File Policy
          </h2>
          <p>
            At StreamSave, privacy is a fundamental core principle of our architecture. **We do not host or store 
            downloaded media files permanently on our servers.** 
          </p>
          <p>
            When a user requests a video download, the file is downloaded to a temporary secure directory on 
            our backend purely for compilation, merging (e.g. video and audio tracks), or transcoding. Once the 
            file is finalized and served to your browser, an automatic deletion process triggers. All processed 
            files are guaranteed to be fully scrubbed and unlinked from our storage system **within 3 minutes** 
            of creation.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-cyan-400 mr-2.5 inline-block" />
            2. Data We Do Not Collect
          </h2>
          <p>
            StreamSave does not require any registration, login, or user profiles. We **never** collect, share, or 
            sell personal user identification data including:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4 text-slate-400">
            <li>Names, email addresses, or phone numbers.</li>
            <li>Browser search history or platform profiles.</li>
            <li>Financial or billing information.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-cyan-400 mr-2.5 inline-block" />
            3. Log Files & Server Security
          </h2>
          <p>
            For security, abuse mitigation, and server performance monitoring, we temporarily log standard 
            server transactions. These logs are cleared regularly and include:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4 text-slate-400">
            <li>Internet Protocol (IP) addresses (for rate-limiting calculations and DDOS prevention).</li>
            <li>Browser type and version (to optimize formats).</li>
            <li>URL request timestamps and platform extractor codes.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-cyan-400 mr-2.5 inline-block" />
            4. Cookies and Advertising
          </h2>
          <p>
            StreamSave does not set tracking cookies. Our server relies purely on standard HTML5 local storage 
            or session variables inside the browser client. If we display advertisements in the future to help pay 
            for bandwidth, those third-party networks may use standard cookies to serve contextual ads, but 
            no personal data is transferred from StreamSave to those partners.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-cyan-400 mr-2.5 inline-block" />
            5. Changes to This Privacy Policy
          </h2>
          <p>
            We may update our Privacy Policy from time to time to align with new compliance directives or 
            server improvements. Any updates will be published on this page with the modified timestamp at 
            the top. Your continued use of StreamSave denotes agreement to these policies.
          </p>
        </section>
      </div>
    </div>
  );
}
