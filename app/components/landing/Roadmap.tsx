import AnimateIn from "@/components/AnimateIn";

const PHASES = [
  {
    phase: "Phase 1",
    label: "Hackathon MVP",
    status: "current",
    items: [
      "Smart contract suite on Solana devnet",
      "Inspector attestation web flow",
      "Mock oracle attestation flow",
      "Receipt minting (SPL token)",
      "Basic lien registry",
    ],
  },
  {
    phase: "Phase 2",
    label: "Pilot",
    status: "next",
    items: [
      "5–10 certified warehouses",
      "1 commodity (cocoa or sesame)",
      "First institutional lending partner onboarded",
      "KYC/KYB integration",
    ],
  },
  {
    phase: "Phase 3",
    label: "Scale",
    status: "future",
    items: [
      "Multi-commodity support",
      "Integration with 2+ Solana lending protocols",
      "Cross-border receipt portability",
      "IoT sensor integration",
    ],
  },
];

function PhaseCard({ phase }: { phase: typeof PHASES[0] }) {
  const isCurrent = phase.status === "current";
  const isFuture  = phase.status === "future";

  return (
    <div
      className={`relative rounded-2xl border p-8 transition-all duration-300 overflow-hidden h-full ${
        isCurrent
          ? "border-teal/25 bg-navy-light shadow-[0_0_40px_#00E5A008]"
          : isFuture
          ? "border-white/[0.06] bg-navy-light/50 opacity-55"
          : "border-white/[0.08] bg-navy-light"
      }`}
    >
      {isCurrent && (
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal/40 to-transparent" />
      )}

      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
            isCurrent ? "bg-teal shadow-[0_0_8px_#00E5A0]" : isFuture ? "bg-white/10" : "bg-white/25"
          }`}
        />
        <span className="font-mono text-[0.62rem] text-white/35 uppercase tracking-wider">
          {phase.phase}
        </span>
        {isCurrent && (
          <span className="ml-auto font-mono text-[0.6rem] text-teal bg-teal/10 border border-teal/20 px-2 py-0.5 rounded-full">
            Now
          </span>
        )}
      </div>

      <h3 className="font-display font-bold text-cream text-[1.1rem] mb-6">{phase.label}</h3>

      <ul className="flex flex-col gap-3">
        {phase.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[0.84rem] text-white/55">
            <svg
              width="14" height="14" viewBox="0 0 14 14" fill="none"
              className="mt-[2px] flex-shrink-0"
              style={{ color: isCurrent ? "#00E5A0" : "rgba(255,255,255,0.2)" }}
            >
              <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Roadmap() {
  return (
    <section className="py-[120px] relative border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimateIn>
          <p className="section-label">Roadmap</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="section-title mb-0">Building in Public</h2>
            <p className="text-[0.95rem] text-white/45 max-w-[360px] leading-[1.7] md:text-right">
              From hackathon MVP to production infrastructure.
            </p>
          </div>
        </AnimateIn>

        {/* ── Desktop grid ── */}
        <div className="hidden md:grid grid-cols-3 gap-5">
          {PHASES.map((phase, i) => (
            <AnimateIn key={phase.phase} delay={i * 80}>
              <PhaseCard phase={phase} />
            </AnimateIn>
          ))}
        </div>

        {/* ── Mobile vertical timeline ── */}
        <div className="md:hidden flex flex-col">
          {PHASES.map((phase, i) => {
            const isCurrent = phase.status === "current";
            const isFuture  = phase.status === "future";
            const isLast    = i === PHASES.length - 1;

            return (
              <AnimateIn key={phase.phase} delay={i * 80}>
                <div className="flex gap-5">
                  {/* Timeline spine */}
                  <div className="flex flex-col items-center flex-shrink-0 w-5 pt-9">
                    {/* Dot */}
                    <div
                      className={`w-3 h-3 rounded-full flex-shrink-0 ${
                        isCurrent
                          ? "bg-teal shadow-[0_0_8px_#00E5A0]"
                          : isFuture
                          ? "bg-white/10"
                          : "bg-white/25"
                      }`}
                    />
                    {/* Connector to next phase */}
                    {!isLast && (
                      <div
                        className={`flex-1 w-px mt-3 ${
                          isCurrent ? "bg-teal/30" : "bg-white/[0.07]"
                        }`}
                      />
                    )}
                  </div>

                  {/* Card */}
                  <div className={`flex-1 pb-6 ${isLast ? "" : ""}`}>
                    <PhaseCard phase={phase} />
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
