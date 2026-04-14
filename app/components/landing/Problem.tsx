import AnimateIn from "@/components/AnimateIn";
import StatCounter from "@/components/StatCounter";

const problems = [
  {
    num: "01",
    title: "No Trusted Verification",
    desc: "There is no standardised, tamper-proof way to verify that a physical commodity actually exists in a warehouse at the claimed quantity and quality.",
  },
  {
    num: "02",
    title: "Double Pledging",
    desc: "The same receipt used as collateral for multiple loans simultaneously. No global, real-time lien registry exists.",
  },
  {
    num: "03",
    title: "Fragmented Systems",
    desc: "National electronic receipt systems don't interoperate. Cross-border commodity collateral is impossible to construct.",
  },
];

export default function Problem() {
  return (
    <section className="py-[120px] relative border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimateIn>
          <p className="section-label">The Problem</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="section-title mb-0 max-w-[480px]">The $100B Financing Gap</h2>
            <p className="text-[0.95rem] text-white/50 max-w-[400px] leading-[1.7] md:text-right">
              Warehouse receipts — the core financial primitive for commodity-backed lending — are
              fundamentally broken in emerging markets.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <AnimateIn key={p.num} delay={i * 80}>
              <div className="relative bg-navy-light border border-white/[0.08] rounded-2xl p-8 group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-red/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] h-full">
                {/* Top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Big background number */}
                <div
                  className="absolute -top-4 -right-2 font-display font-extrabold text-[6rem] leading-none select-none pointer-events-none transition-all duration-300 opacity-[0.04] group-hover:opacity-[0.07]"
                  style={{ color: "#FF4D6A" }}
                >
                  {p.num}
                </div>

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-red/[0.08] border border-red/15 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-red/[0.12]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-red">
                    <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <span className="font-mono text-[0.6rem] text-white/25 tracking-widest uppercase mb-2 block">{p.num}</span>
                <h3 className="font-display font-bold text-[1.1rem] text-cream mb-3 leading-snug">{p.title}</h3>
                <p className="text-[0.88rem] text-white/55 leading-[1.7]">{p.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Stat callout */}
        <AnimateIn delay={240}>
          <div className="mt-10 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-navy-light">
            <div className="absolute inset-0 bg-gradient-to-br from-amber/[0.04] to-transparent" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 p-8 md:p-10 text-center md:text-left">
              <div className="flex-shrink-0">
                <StatCounter
                  target={100}
                  prefix="$"
                  suffix="B+"
                  duration={1800}
                  className="font-display font-extrabold text-[3rem] text-amber leading-none"
                />
              </div>
              <div className="w-px h-12 bg-white/[0.08] hidden md:block" />
              <p className="text-[1rem] text-white/55 max-w-[580px] leading-[1.7]">
                in sub-Saharan African agricultural commodity financing goes unfunded each year due to
                inadequate collateral infrastructure — not lack of underlying value.
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
