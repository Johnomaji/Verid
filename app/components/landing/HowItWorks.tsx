const STEPS = [
  {
    num: "01",
    title: "On-site Inspection",
    desc: "Third-party inspector verifies warehouse inventory on-site",
    accent: "#00E5A0",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "On-chain Attestation",
    desc: "Signed attestation anchored on-chain via Solana program",
    accent: "#00E5A0",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Receipt Minted",
    desc: "Receipt issued as SPL token with embedded metadata",
    accent: "#F5A623",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Liquidity Unlocked",
    desc: "Institutional lender provides USDC against verified collateral",
    accent: "#818CF8",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-[120px] relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <p className="section-label justify-center flex">How It Works</p>
          <h2 className="section-title mx-auto max-w-[500px]">From Floor to Liquidity in 4 Steps</h2>
        </div>

        {/* Steps grid */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-[28px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px bg-gradient-to-r from-teal/30 via-amber/20 to-[#818CF8]/30" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.num} className="flex flex-col items-center text-center gap-5">
                {/* Circle */}
                <div
                  className="relative w-14 h-14 rounded-full flex items-center justify-center z-10 border transition-all duration-300"
                  style={{
                    background: `${step.accent}12`,
                    borderColor: `${step.accent}30`,
                    color: step.accent,
                  }}
                >
                  {step.icon}
                  {/* Step number */}
                  <span
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center font-mono text-[0.55rem] font-bold border"
                    style={{
                      background: "#0A1628",
                      borderColor: `${step.accent}40`,
                      color: step.accent,
                    }}
                  >
                    {i + 1}
                  </span>
                </div>

                <div>
                  <h4 className="font-display font-bold text-cream text-[0.95rem] mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[0.82rem] text-white/45 leading-[1.65]">{step.desc}</p>
                </div>

                {/* Mobile connector */}
                {i < STEPS.length - 1 && (
                  <div className="md:hidden w-px h-8 bg-gradient-to-b from-white/15 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 text-center">
          <p className="text-[0.82rem] text-white/30 font-mono">
            End-to-end time: minutes, not months.
          </p>
        </div>
      </div>
    </section>
  );
}
