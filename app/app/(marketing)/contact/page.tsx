"use client";

import { useState } from "react";

const CONTACT_CHANNELS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Email",
    value: "admin@veridlayer.com",
    href: "mailto:admin@veridlayer.com",
    accent: "#00E5A0",
    note: "We reply within 24 hours",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Headquarters",
    value: "Lagos, Nigeria",
    href: null,
    accent: "#F5A623",
    note: "West Africa operations",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "A product of",
    value: "Motiv Systems Ltd",
    href: null,
    accent: "#00B8D4",
    note: "RC: 9437656",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Built on",
    value: "Solana · Devnet",
    href: null,
    accent: "#818CF8",
    note: "Colosseum Frontier Hackathon",
  },
];

const INQUIRY_TYPES = [
  "Partnership",
  "Investor Relations",
  "Warehouse Onboarding",
  "Technical Integration",
  "Press & Media",
  "General Inquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Simulate send
    await new Promise((res) => setTimeout(res, 1200));
    setStatus("sent");
  }

  return (
    <main className="min-h-screen pt-[100px] pb-[120px] relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] rounded-full bg-teal opacity-[0.05] blur-[160px] -top-[200px] left-1/2 -translate-x-1/2" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-amber opacity-[0.04] blur-[140px] bottom-0 -right-[100px]" />
        <div className="absolute inset-0 bg-grid-white bg-grid [mask-image:radial-gradient(ellipse_60%_40%_at_50%_20%,black,transparent)]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Page header */}
        <div className="text-center mb-16">
          <p className="section-label">Contact</p>
          <h1 className="section-title mx-auto max-w-[560px]">
            Let&apos;s Build the{" "}
            <span className="bg-gradient-to-br from-teal to-[#00B8D4] bg-clip-text text-transparent">
              Future Together
            </span>
          </h1>
          <p className="text-[0.95rem] text-white/45 max-w-[520px] mx-auto leading-[1.75] mt-4">
            Whether you&apos;re a warehouse operator, institutional lender, potential partner, or investor — we want to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
          {/* ── Form panel ── */}
          <div className="bg-navy-light border border-white/[0.07] rounded-2xl p-8 md:p-10 relative overflow-hidden">
            {/* Top glow */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal/30 to-transparent" />

            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                <div className="w-16 h-16 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-teal">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-cream text-xl mb-2">Message Sent</h3>
                  <p className="text-white/45 text-sm max-w-[320px] leading-relaxed">
                    Thanks for reaching out. A member of our team will respond to{" "}
                    <span className="text-teal">{form.email}</span> within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => { setForm({ name: "", email: "", type: "", message: "" }); setStatus("idle"); }}
                  className="mt-2 font-mono text-[0.7rem] uppercase tracking-wider text-white/35 hover:text-cream transition-colors duration-200"
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display font-bold text-cream text-xl mb-1">Send a Message</h2>
                <p className="text-white/35 text-[0.84rem] mb-8">
                  Direct email:{" "}
                  <a href="mailto:admin@veridlayer.com" className="text-teal hover:underline">
                    admin@veridlayer.com
                  </a>
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[0.62rem] uppercase tracking-wider text-white/30">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[0.62rem] uppercase tracking-wider text-white/30">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@organization.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  {/* Inquiry type */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[0.62rem] uppercase tracking-wider text-white/30">
                      Inquiry Type
                    </label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className="input-field appearance-none cursor-pointer"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(250,250,250,0.25)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" }}
                    >
                      <option value="" disabled>Select a category…</option>
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-navy-mid">{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[0.62rem] uppercase tracking-wider text-white/30">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your use case, interest, or question…"
                      className="input-field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.25"/>
                          <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* ── Right sidebar ── */}
          <div className="flex flex-col gap-5">
            {/* Contact channels */}
            {CONTACT_CHANNELS.map((ch) => (
              <div
                key={ch.label}
                className="bg-navy-light border border-white/[0.07] rounded-2xl p-6 flex items-start gap-4 group hover:border-white/[0.13] transition-all duration-300 relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${ch.accent}50, transparent)` }}
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `${ch.accent}14`, color: ch.accent, border: `1px solid ${ch.accent}25` }}
                >
                  {ch.icon}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[0.6rem] uppercase tracking-wider text-white/30 mb-1">{ch.label}</p>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      className="font-display font-semibold text-cream text-[0.9rem] hover:underline block truncate"
                      style={{ color: ch.accent }}
                    >
                      {ch.value}
                    </a>
                  ) : (
                    <p className="font-display font-semibold text-cream text-[0.9rem]">{ch.value}</p>
                  )}
                  <p className="text-[0.75rem] text-white/30 mt-0.5">{ch.note}</p>
                </div>
              </div>
            ))}

            {/* Africa map card */}
            <div className="bg-navy-light border border-teal/[0.12] rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal/30 to-transparent" />
              <p className="font-mono text-[0.6rem] uppercase tracking-wider text-teal mb-4">Operations Focus</p>

              {/* SVG Africa map */}
              <div className="relative w-full flex justify-center">
                <svg
                  viewBox="0 0 200 215"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-[220px]"
                >
                  {/* Subtle grid */}
                  {[60, 100, 140].map((x) => (
                    <line key={`vl-${x}`} x1={x} y1="0" x2={x} y2="215" stroke="rgba(250,250,250,0.035)" strokeWidth="0.5"/>
                  ))}
                  {[53, 107, 161].map((y) => (
                    <line key={`hl-${y}`} x1="0" y1={y} x2="200" y2={y} stroke="rgba(250,250,250,0.035)" strokeWidth="0.5"/>
                  ))}

                  {/* Africa continent */}
                  <path
                    d="M 95 3 L 125 3 L 152 14 L 163 30 L 168 52 L 170 72 L 180 72 L 175 92 L 168 115 L 160 138 L 145 160 L 128 182 L 110 198 L 90 202 L 70 196 L 50 180 L 35 158 L 23 135 L 18 110 L 20 88 L 28 82 L 45 88 L 62 88 L 72 86 L 68 78 L 55 82 L 40 78 L 28 72 L 22 62 L 22 45 L 32 28 L 50 14 L 70 6 Z"
                    fill="rgba(15,31,56,0.9)"
                    stroke="rgba(250,250,250,0.1)"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />

                  {/* Lagos dot — ~(67, 87) */}
                  {/* Outer pulse ring */}
                  <circle cx="67" cy="87" r="5" fill="none" stroke="#00E5A0" strokeWidth="1">
                    <animate attributeName="r" values="5;13" dur="2.2s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="0.45;0" dur="2.2s" repeatCount="indefinite"/>
                  </circle>
                  {/* Inner dot */}
                  <circle cx="67" cy="87" r="3.5" fill="#00E5A0" />
                  <circle cx="67" cy="87" r="1.5" fill="#0A1628" />

                  {/* Lagos label */}
                  <text x="75" y="85" fill="#00E5A0" fontSize="7.5" fontFamily="monospace" letterSpacing="0.8" opacity="0.9">Lagos</text>

                  {/* Abidjan secondary dot */}
                  <circle cx="49" cy="91" r="2" fill="#F5A623" opacity="0.55"/>
                </svg>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-teal shadow-[0_0_6px_#00E5A0]" />
                  <span className="font-mono text-[0.62rem] text-white/50">Lagos, Nigeria — HQ</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber opacity-55" />
                  <span className="font-mono text-[0.62rem] text-white/35">Abidjan, Côte d&apos;Ivoire</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal animate-[pulse-dot_2s_ease-in-out_infinite]" />
                <span className="font-mono text-[0.62rem] text-teal">Live on Solana Devnet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
