"use client";

import Link from "next/link";
import StatCounter from "@/components/StatCounter";

const STATS = [
  { target: 100,  prefix: "$", suffix: "B+", decimals: 0, label: "Financing gap in African commodities" },
  { target: 3,    prefix: "",  suffix: "",   decimals: 0, label: "Infrastructure layers" },
  { target: 0.4,  prefix: "",  suffix: "s",  decimals: 1, label: "Solana finality" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-[120px] pb-[80px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[700px] h-[700px] rounded-full bg-teal opacity-[0.08] blur-[140px] -top-[200px] -right-[150px] animate-[float-orb_20s_ease-in-out_infinite]" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-amber opacity-[0.07] blur-[130px] bottom-[-100px] -left-[100px] animate-[float-orb_25s_ease-in-out_infinite_reverse]" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-indigo opacity-[0.05] blur-[120px] top-[30%] left-[30%]" />
        <div className="absolute inset-0 bg-grid-white bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="container max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="badge">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-[pulse-dot_2s_ease-in-out_infinite]" />
                Built on Solana
              </span>
              <span className="badge">Colosseum Frontier Hackathon</span>
              <span className="badge">RWA Track</span>
            </div>

            <h1
              className="font-display font-extrabold text-cream mb-6"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 4rem)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
            >
              Turn Stranded Capital Into{" "}
              <span className="bg-gradient-to-br from-teal via-[#00CFA0] to-[#00B8D4] bg-clip-text text-transparent">
                On-Chain Collateral
              </span>
            </h1>

            <p className="text-[1.05rem] text-white/55 max-w-[560px] leading-[1.75] mb-10">
              VeridLayer is the verification and liquidity layer that lets institutions lend against
              physically verified warehouse receipts on Solana — starting with $100B+ in underfinanced
              African commodities.
            </p>

            <div className="flex flex-wrap gap-3.5 mb-14">
              <Link href="/dashboard/warehouse" className="btn-primary">
                Get Started
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/#how-it-works" className="btn-secondary">
                How It Works
              </Link>
            </div>

            {/* Animated stats */}
            <div className="flex gap-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="stat-value">
                    <StatCounter
                      target={s.target}
                      prefix={s.prefix}
                      suffix={s.suffix}
                      decimals={s.decimals}
                      duration={1600}
                    />
                  </div>
                  <div className="stat-label max-w-[90px]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — animated receipt card */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="absolute w-[340px] h-[340px] rounded-full bg-teal/[0.1] blur-[80px]" />

            <div className="relative w-[340px] bg-navy-light border border-teal/20 rounded-2xl p-6 shadow-[0_0_80px_#00E5A012]">
              {/* Card header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-teal">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-mono text-[0.6rem] text-white/30 uppercase tracking-wider">Receipt Token</p>
                    <p className="text-cream font-bold text-sm">RCP-2024-001</p>
                  </div>
                </div>
                <span className="pill-teal">VERIFIED</span>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-5">
                {[
                  { label: "Commodity", value: "Cocoa Beans", highlight: false },
                  { label: "Quantity",  value: "24,500 kg",   highlight: false },
                  { label: "Grade",     value: "Grade A",     highlight: false },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-[0.8rem] text-white/40">{row.label}</span>
                    <span className="text-[0.85rem] font-medium text-cream">{row.value}</span>
                  </div>
                ))}
                {/* Face value — animated counter */}
                <div className="flex items-center justify-between">
                  <span className="text-[0.8rem] text-white/40">Face Value</span>
                  <StatCounter
                    target={61250}
                    prefix="$"
                    duration={2200}
                    className="text-[0.85rem] font-medium text-amber"
                  />
                </div>
              </div>

              {/* Attestation chain — staggered pulse */}
              <div className="border-t border-white/[0.06] pt-4">
                <p className="font-mono text-[0.58rem] text-white/25 uppercase tracking-widest mb-3">
                  Attestation Chain
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full bg-teal animate-[pulse-dot_2s_ease-in-out_infinite]"
                      style={{ animationDelay: "0s", boxShadow: "0 0 6px #00E5A0" }}
                    />
                    <span className="text-[0.72rem] text-white/50">GPS Verified</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-teal/30 to-white/10" />
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full bg-teal animate-[pulse-dot_2s_ease-in-out_infinite]"
                      style={{ animationDelay: "0.6s", boxShadow: "0 0 6px #00E5A0" }}
                    />
                    <span className="text-[0.72rem] text-white/50">On-chain</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-amber/30" />
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full bg-amber animate-[pulse-dot_2s_ease-in-out_infinite]"
                      style={{ animationDelay: "1.2s", boxShadow: "0 0 6px #F5A623" }}
                    />
                    <span className="text-[0.72rem] text-white/50">SPL Minted</span>
                  </div>
                </div>
              </div>

              {/* Warehouse */}
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-white/30">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-[0.75rem] text-white/35">Lagos Cocoa Hub</span>
                </div>
                <span className="font-mono text-[0.6rem] text-white/20">★★★★★</span>
              </div>
            </div>

            {/* Floating loan card — bobs up and down */}
            <div className="absolute -bottom-4 -left-10 bg-navy-mid border border-[#818CF8]/20 rounded-xl p-4 w-[178px] shadow-[0_8px_30px_rgba(0,0,0,0.4)] animate-[float-card_4s_ease-in-out_infinite]">
              <p className="font-mono text-[0.58rem] text-[#818CF8] uppercase tracking-wider mb-1.5">Active Loan</p>
              <p className="font-display font-bold text-cream text-xl leading-none mb-0.5">$42,875</p>
              <p className="text-[0.7rem] text-white/35">70% LTV · 13.5% APR</p>
              <div className="mt-3 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#818CF8]/70" style={{ width: "70%" }} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
