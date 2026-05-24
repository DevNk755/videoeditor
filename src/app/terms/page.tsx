export default function TermsOfService() {
  return (
    <div className="flex-grow flex flex-col items-center justify-start px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto w-full relative z-10">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-violet-400 bg-clip-text text-transparent mb-4">
          Terms of Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-widest">
          Last Updated: May 2026
        </p>
      </div>

      <div className="w-full glass-panel rounded-3xl p-6 sm:p-10 border border-white/5 space-y-8 text-sm sm:text-base text-slate-300 leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using StreamSave (&quot;the Service&quot;), you acknowledge that you have read, 
            understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, 
            please immediately discontinue your use of our platform.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            2. Permitted Use & Copyright Limitations
          </h2>
          <p>
            StreamSave is an online media manipulation and processing tool. The Service is provided solely 
            for **personal, non-commercial, and educational offline archival use**. 
          </p>
          <p>
            **IMPORTANT WARNING**: You are strictly prohibited from using this Service to download copyrighted 
            or DRM-protected materials without the express authorization of the content creator or copyright holder. 
            Downloading, copying, or distributing copyrighted material without authorization is a violation of international 
            copyright laws and our terms. You represent and warrant that you own or have the necessary licenses 
            for any URL you submit to the Service.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            3. Disclaimer of Affiliation
          </h2>
          <p>
            StreamSave is an independent service provider. We are **not affiliated, associated, authorized, 
            endorsed by, or in any way officially connected** with Google, YouTube, Meta, Instagram, Facebook, 
            TikTok, ByteDance, Twitter/X, Vimeo, or any of their subsidiaries or affiliates. All trademarks, 
            service marks, and trade names are the property of their respective owners.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            4. Abuse and Rate Limiting
          </h2>
          <p>
            You agree not to use the Service to build automated scrapers, flood our servers with concurrent request 
            queues, bypass our web application interfaces, or violate server stability. We reserve the right to 
            employ rate-limiting filters, IP blocklists, and CAPTCHA screens to maintain the stability of the platform.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            5. DMCA and Intellectual Property Policy
          </h2>
          <p>
            We take copyright infringement very seriously. If you are a copyright holder and wish to block the 
            processing or downloading of specific public links under your authority, please submit a formal DMCA 
            takedown notice or block request to our agent at **dmca@streamsave.me**. Upon validation, we will 
            restrict the processing of those URLs globally.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center">
            <span className="w-1.5 h-6 rounded bg-violet-500 mr-2.5 inline-block" />
            6. Limitation of Liability
          </h2>
          <p>
            The Service is provided &quot;as is&quot; without warranties of any kind. Under no circumstances 
            shall StreamSave, its developers, or its hosts be liable for any indirect, incidental, or consequential 
            damages, including legal penalties or loss of data, arising out of your misuse or unauthorized use of 
            downloaded materials.
          </p>
        </section>
      </div>
    </div>
  );
}
