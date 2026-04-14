import AnimateIn from "@/components/AnimateIn";

const CARDS = [
  {
    metric: "0.4s",
    title: "Finality",
    desc: "Sub-second confirmation for time-sensitive commodity verification. Inspectors get on-chain proof before leaving the warehouse floor.",
    accent: "#00E5A0",
  },
  {
    metric: "<$0.001",
    title: "Per Transaction",
    desc: "Fractions of a cent makes this viable at 10,000+ receipts per month. Impossible on Ethereum L1. Practical only on Solana.",
    accent: "#00E5A0",
  },
  {
    metric: "DeFi",
    title: "Ecosystem",
    desc: "Direct integration with Credix, Pyth oracles, USDC on Solana, and the SuperteamNG builder network across West Africa.",
    accent: "#F5A623",
  },
  {
    metric: "SPL",
    title: "Token Standard",
    desc: "Receipts are standard SPL tokens — pluggable into any Solana DeFi protocol, lending pool, or structured product from day one.",
    accent: "#818CF8",
  },
];

export default function WhySolana() {
  return (
    <section className="py-[120px] relative border-t border-white/[0.04]">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[300px] rounded-full bg-teal/[0.04] blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <AnimateIn>
          <p className="section-label">Why Solana</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="section-title mb-0">Built for the Speed of Trade</h2>
            <p className="text-[0.95rem] text-white/45 max-w-[360px] leading-[1.7] md:text-right">
              The infrastructure that makes verifiable commodity finance real.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CARDS.map((card, i) => (
            <AnimateIn key={card.title} delay={i * 80}>
              <div className="group relative bg-navy-light border border-white/[0.08] rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)` }}
                />

                <div
                  className="font-display font-extrabold text-[2rem] leading-none mb-1.5 transition-colors duration-300"
                  style={{ color: card.accent }}
                >
                  {card.metric}
                </div>
                <div className="font-display font-bold text-cream text-[1rem] mb-3">{card.title}</div>
                <p className="text-[0.82rem] text-white/45 leading-[1.65]">{card.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
