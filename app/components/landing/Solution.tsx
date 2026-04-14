import AnimateIn from "@/components/AnimateIn";

const LAYERS = [
  {
    num: "01",
    name: "Physical Oracle Network",
    desc: "Credentialed third-party inspectors perform GPS-tagged, photo-verified, cryptographically signed attestations of warehouse inventory — anchored on-chain. Recurring re-verification with staking mechanics: inspectors stake reputation tokens, slashing on disputed inspections.",
    tags: ["GPS Attestation", "Staking / Slashing", "IoT Sensors", "Recurring Audits"],
    accent: "#00E5A0",
    accentDim: "rgba(0,229,160,0.06)",
    accentBorder: "rgba(0,229,160,0.12)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    num: "02",
    name: "Receipt Token Protocol",
    desc: "Warehouse receipts minted as SPL tokens on Solana with embedded oracle metadata. On-chain lien registry records encumbrances, supports partial pledging, enforces priority of claims. Legal enforceability via jurisdiction-specific opinion wrappers aligned with UNCITRAL frameworks.",
    tags: ["SPL Tokens", "Lien Registry", "UNCITRAL", "Partial Pledging"],
    accent: "#F5A623",
    accentDim: "rgba(245,166,35,0.06)",
    accentBorder: "rgba(245,166,35,0.12)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
  },
  {
    num: "03",
    name: "Institutional Lending",
    desc: "Verified receipts flow into institutional lending pools — trade finance funds and DFIs provide USDC credit lines against pooled collateral. Dynamic LTV based on commodity type, warehouse rating, and inspection recency. Direct integration with Solana DeFi credit protocols.",
    tags: ["USDC Lending", "Dynamic LTV", "Credix Integration", "KYC / KYB"],
    accent: "#818CF8",
    accentDim: "rgba(129,140,248,0.06)",
    accentBorder: "rgba(129,140,248,0.12)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14v-4m0-4V8"/>
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
      </svg>
    ),
  },
];

export default function Solution() {
  return (
    <section className="py-[120px] relative border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimateIn>
          <p className="section-label">The Solution</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="section-title mb-0 max-w-[400px]">Three Layers, One Protocol</h2>
            <p className="text-[0.95rem] text-white/50 max-w-[420px] leading-[1.7] md:text-right">
              Three infrastructure layers that transform physical commodity inventory into programmable,
              institution-grade on-chain collateral.
            </p>
          </div>
        </AnimateIn>

        <div className="flex flex-col gap-3">
          {LAYERS.map((layer, i) => (
            <AnimateIn key={layer.num} delay={i * 80}>
              <div
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] transition-all duration-300 hover:border-white/[0.15] hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)]"
                style={{ background: `linear-gradient(135deg, ${layer.accentDim} 0%, rgba(15,31,56,1) 50%)` }}
              >
                {/* Left accent bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: layer.accent }}
                />

                <div className="pl-8 pr-8 py-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-start">
                  {/* Left */}
                  <div className="flex flex-col gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300"
                      style={{
                        background: layer.accentDim,
                        borderColor: layer.accentBorder,
                        color: layer.accent,
                      }}
                    >
                      {layer.icon}
                    </div>
                    <div>
                      <span
                        className="font-mono text-[0.6rem] tracking-[0.18em] uppercase block mb-1.5"
                        style={{ color: layer.accent, opacity: 0.7 }}
                      >
                        {layer.num}
                      </span>
                      <h3 className="font-display font-bold text-[1.15rem] text-cream leading-snug">
                        {layer.name}
                      </h3>
                    </div>
                  </div>

                  {/* Right */}
                  <div>
                    <p className="text-[0.9rem] text-white/55 leading-[1.75] mb-5">{layer.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {layer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[0.62rem] px-2.5 py-1 rounded-lg border transition-colors duration-200"
                          style={{
                            background: layer.accentDim,
                            borderColor: layer.accentBorder,
                            color: layer.accent,
                            opacity: 0.85,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
