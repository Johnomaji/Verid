import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-teal opacity-[0.05] blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-amber opacity-[0.03] blur-[120px] bottom-0 right-0" />
        <div className="absolute inset-0 bg-grid-white bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-[540px] mx-auto">
        <p className="section-label justify-center flex mb-8">Error 404</p>

        {/* Giant 404 */}
        <h1
          className="font-display font-extrabold text-cream mb-6 leading-none"
          style={{ fontSize: "clamp(7rem, 22vw, 13rem)", letterSpacing: "-0.06em" }}
        >
          <span className="bg-gradient-to-br from-teal to-[#00B8D4] bg-clip-text text-transparent">4</span>
          <span className="text-white/10">0</span>
          <span className="bg-gradient-to-br from-teal to-[#00B8D4] bg-clip-text text-transparent">4</span>
        </h1>

        <p className="font-display font-bold text-cream text-xl mb-4 leading-snug">
          Receipt Not Found
        </p>
        <p className="text-[0.92rem] text-white/40 leading-[1.75] mb-10">
          The warehouse receipt you&apos;re looking for may have been moved, expired, or never minted on-chain.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>

        {/* Mono footnote */}
        <p className="font-mono text-[0.6rem] text-white/20 mt-12 uppercase tracking-wider">
          VeridLayer · Built on Solana
        </p>
      </div>
    </main>
  );
}
