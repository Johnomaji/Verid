"use client";

import Link from "next/link";
import { useState } from "react";
import AnimateIn from "@/components/AnimateIn";

const ROLES = [
  {
    title: "Warehouse Operator",
    desc: "Register your facility, request inspections, and unlock liquidity against your stored inventory.",
    href: "/dashboard/warehouse",
    label: "Start as Operator",
    accent: "#F5A623",
    accentDim: "rgba(245,166,35,0.06)",
    accentBorder: "rgba(245,166,35,0.15)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    title: "Institutional Lender",
    desc: "Access commodity-backed lending pools with on-chain collateral verification and dynamic LTV.",
    href: "/dashboard/lender",
    label: "Explore Lending",
    accent: "#818CF8",
    accentDim: "rgba(129,140,248,0.06)",
    accentBorder: "rgba(129,140,248,0.15)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
  {
    title: "Inspection Firm",
    desc: "Earn by staking reputation and submitting GPS-tagged, cryptographically signed inventory attestations.",
    href: "/dashboard/inspector",
    label: "Join as Inspector",
    accent: "#00E5A0",
    accentDim: "rgba(0,229,160,0.06)",
    accentBorder: "rgba(0,229,160,0.15)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
];

export default function CTA() {
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setEmailStatus("sending");
    await new Promise((r) => setTimeout(r, 900));
    setEmailStatus("sent");
  }

  return (
    <section className="py-[120px] relative overflow-hidden border-t border-white/[0.04]">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[800px] h-[400px] rounded-full bg-teal/[0.05] blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <AnimateIn className="text-center mb-14">
          <p className="section-label justify-center flex">Get Involved</p>
          <h2 className="section-title mx-auto max-w-[560px]">
            Join the Trust Layer for African Commodities
          </h2>
          <p className="text-[1rem] text-white/50 max-w-[560px] mx-auto leading-[1.7]">
            Whether you&apos;re a warehouse operator, institutional lender, inspection firm, or Solana
            developer — we want to hear from you.
          </p>
        </AnimateIn>

        {/* Role cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ROLES.map((role, i) => (
            <AnimateIn key={role.title} delay={i * 80}>
              <div
                className="group relative rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(0,0,0,0.35)] overflow-hidden h-full"
                style={{
                  background: `linear-gradient(135deg, ${role.accentDim} 0%, rgba(15,31,56,1) 60%)`,
                  borderColor: role.accentBorder,
                }}
              >
                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[1px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${role.accent}, transparent)` }}
                />

                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center border mb-5 transition-all duration-300"
                  style={{
                    background: role.accentDim,
                    borderColor: role.accentBorder,
                    color: role.accent,
                  }}
                >
                  {role.icon}
                </div>

                <h3 className="font-display font-bold text-cream text-[1.05rem] mb-2.5">{role.title}</h3>
                <p className="text-[0.86rem] text-white/50 leading-[1.7] mb-6">{role.desc}</p>

                <Link
                  href={role.href}
                  className="inline-flex items-center gap-2 text-[0.84rem] font-semibold no-underline transition-all duration-200 group-hover:gap-3"
                  style={{ color: role.accent }}
                >
                  {role.label}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Email capture */}
        <AnimateIn delay={240} className="mt-14">
          <div className="max-w-[520px] mx-auto text-center">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-white/30 mb-5">
              Stay updated on launch &amp; partnerships
            </p>
            {emailStatus === "sent" ? (
              <div className="flex items-center justify-center gap-3 py-4">
                <div className="w-7 h-7 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-teal">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[0.88rem] text-white/50">
                  You&apos;re on the list. We&apos;ll be in touch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEmail} className="flex gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="input-field flex-1 text-[0.88rem]"
                />
                <button
                  type="submit"
                  disabled={emailStatus === "sending"}
                  className="btn-primary whitespace-nowrap disabled:opacity-60"
                >
                  {emailStatus === "sending" ? (
                    <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.25"/>
                      <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  ) : (
                    "Notify Me"
                  )}
                </button>
              </form>
            )}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
