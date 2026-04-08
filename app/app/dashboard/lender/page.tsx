"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const MOCK_POOL = {
  totalDeposited: "$2,450,000",
  available: "$1,820,000",
  utilization: 25.7,
  activeLoans: 3,
  avgLtv: "68%",
  apy: "14.2%",
};

const MOCK_LOANS = [
  { id: "LOAN-001", receipt: "RCP-001", commodity: "Cocoa", borrower: "7xKX…3rPq", principal: "$42,875", ltv: "70%", rate: "13.5%", due: "2026-09-25", status: "ACTIVE" },
  { id: "LOAN-002", receipt: "RCP-003", commodity: "Sesame", borrower: "4mNQ…9sLr", principal: "$14,400", ltv: "65%", rate: "14.0%", due: "2026-07-10", status: "ACTIVE" },
  { id: "LOAN-003", receipt: "RCP-005", commodity: "Grain", borrower: "2kPZ…1tYm", principal: "$88,000", ltv: "72%", rate: "15.0%", due: "2026-06-01", status: "ACTIVE" },
];

const MOCK_COLLATERAL = [
  { id: "RCP-001", commodity: "Cocoa", qty: "24,500 kg", grade: "A", warehouse: "Lagos Cocoa Hub", stars: 5, faceValue: "$61,250", lastVerified: "2026-03-25", health: "good" },
  { id: "RCP-003", commodity: "Sesame", qty: "14,800 kg", grade: "B", warehouse: "Kano Sesame Depot", stars: 4, faceValue: "$22,200", lastVerified: "2026-03-22", health: "good" },
  { id: "RCP-005", commodity: "Grain", qty: "200,000 kg", grade: "A", warehouse: "Abuja Grain Store", stars: 5, faceValue: "$122,000", lastVerified: "2026-03-18", health: "watch" },
];

const HEALTH: Record<string, { label: string; cls: string }> = {
  good: { label: "HEALTHY", cls: "pill-teal" },
  watch: { label: "WATCH", cls: "pill-amber" },
  risk: { label: "AT RISK", cls: "pill-red" },
};

export default function LenderDashboard() {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<"pool" | "loans" | "collateral">("pool");

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-8 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-[#818CF8]/10 blur-[60px] rounded-full scale-150" />
          <div className="relative w-20 h-20 rounded-2xl bg-[#818CF8]/[0.08] border border-[#818CF8]/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#818CF8]">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="max-w-sm">
          <h2 className="font-display font-bold text-cream text-2xl mb-3">Lender Portal</h2>
          <p className="text-white/45 text-sm leading-[1.7] mb-8">
            Connect your wallet to access institutional lending pools and manage collateral positions.
          </p>
          <WalletMultiButton style={{ background: "#818CF8", color: "#0A1628", fontWeight: 700, borderRadius: "10px", width: "100%", justifyContent: "center" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[0.65rem] text-[#818CF8] uppercase tracking-[0.18em] block mb-1.5">Lender Portal</span>
          <h1 className="font-display font-extrabold text-cream text-2xl leading-tight tracking-tight mb-1">
            Institutional Lending Pool
          </h1>
          <p className="font-mono text-[0.72rem] text-white/30">
            {publicKey?.toBase58().slice(0, 8)}…{publicKey?.toBase58().slice(-6)}
          </p>
        </div>
        <button className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 text-[0.84rem] font-semibold rounded-xl border border-[#818CF8]/25 bg-[#818CF8]/[0.08] text-[#818CF8] hover:bg-[#818CF8]/[0.14] hover:border-[#818CF8]/40 transition-all duration-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Deposit USDC
        </button>
      </div>

      {/* Pool stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total Deposited", value: MOCK_POOL.totalDeposited },
          { label: "Available", value: MOCK_POOL.available },
          { label: "Utilization", value: `${MOCK_POOL.utilization}%` },
          { label: "Active Loans", value: String(MOCK_POOL.activeLoans) },
          { label: "Avg LTV", value: MOCK_POOL.avgLtv },
          { label: "Pool APY", value: MOCK_POOL.apy },
        ].map((s) => (
          <div key={s.label} className="bg-navy-light border border-white/[0.07] rounded-2xl p-4 transition-all duration-300 hover:border-[#818CF8]/15">
            <div className="font-display font-bold text-[#818CF8] text-[1.35rem] leading-none mb-1.5">{s.value}</div>
            <div className="text-[0.72rem] text-white/35 leading-snug">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-white/[0.06]">
        {(["pool", "loans", "collateral"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-[0.84rem] font-medium border-b-2 transition-all duration-200 bg-transparent capitalize ${
              activeTab === tab
                ? "text-[#818CF8] border-[#818CF8]"
                : "text-white/35 border-transparent hover:text-white/65"
            }`}
          >
            {tab === "pool" ? "Pool Overview" : tab === "loans" ? "Active Loans" : "Collateral"}
          </button>
        ))}
      </div>

      {/* Pool overview */}
      {activeTab === "pool" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-navy-light border border-white/[0.07] rounded-2xl p-6">
            <h3 className="font-display font-bold text-cream text-[1rem] mb-5">Pool Utilization</h3>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-white/45">Deployed</span>
              <span className="text-[#818CF8] font-medium">{MOCK_POOL.utilization}%</span>
            </div>
            <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden mb-5">
              <div
                className="h-full rounded-full"
                style={{ width: `${MOCK_POOL.utilization}%`, background: "linear-gradient(90deg, #818CF8, #A5B4FC)" }}
              />
            </div>
            <div className="space-y-2.5">
              {[
                { label: "Total Deposited", value: MOCK_POOL.totalDeposited },
                { label: "Outstanding Loans", value: "$145,275" },
                { label: "Available Liquidity", value: MOCK_POOL.available },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-sm">
                  <span className="text-white/40">{row.label}</span>
                  <span className="text-cream font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-light border border-white/[0.07] rounded-2xl p-6">
            <h3 className="font-display font-bold text-cream text-[1rem] mb-5">Commodity Exposure</h3>
            {[
              { commodity: "Cocoa", share: 47, value: "$42,875" },
              { commodity: "Sesame", share: 16, value: "$14,400" },
              { commodity: "Grain", share: 37, value: "$88,000" },
            ].map((c) => (
              <div key={c.commodity} className="mb-4">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-white/55">{c.commodity}</span>
                  <span className="text-white/35 text-xs">{c.value} ({c.share}%)</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${c.share}%`, background: "linear-gradient(90deg, #F5A623, #FFD700)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Loans */}
      {activeTab === "loans" && (
        <div className="space-y-3">
          {MOCK_LOANS.map((loan) => (
            <div
              key={loan.id}
              className="bg-navy-light border border-white/[0.07] rounded-2xl p-5 transition-all duration-300 hover:border-[#818CF8]/15 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-[0.68rem] text-white/25">{loan.id}</span>
                    <span className="pill-teal">{loan.status}</span>
                  </div>
                  <p className="text-cream text-sm font-medium">{loan.commodity} — {loan.receipt}</p>
                  <p className="text-white/35 text-xs mt-0.5 font-mono">Borrower: {loan.borrower}</p>
                </div>
                <div className="flex gap-7 text-sm">
                  {[
                    { label: "Principal", value: loan.principal, cls: "text-cream" },
                    { label: "LTV", value: loan.ltv, cls: "text-amber" },
                    { label: "Rate", value: loan.rate, cls: "text-[#818CF8]" },
                    { label: "Due", value: loan.due, cls: "text-white/50 font-mono text-xs" },
                  ].map((col) => (
                    <div key={col.label}>
                      <p className="text-white/25 text-xs mb-0.5">{col.label}</p>
                      <p className={`font-medium ${col.cls}`}>{col.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Collateral */}
      {activeTab === "collateral" && (
        <div className="space-y-3">
          {MOCK_COLLATERAL.map((col) => (
            <div
              key={col.id}
              className="bg-navy-light border border-white/[0.07] rounded-2xl p-5 transition-all duration-300 hover:border-white/[0.12] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-cream font-semibold text-sm">{col.id}</span>
                    <span className={HEALTH[col.health].cls}>{HEALTH[col.health].label}</span>
                  </div>
                  <p className="text-white/40 text-xs">
                    {col.warehouse} {"★".repeat(col.stars)}
                  </p>
                </div>
                <div className="flex gap-7 text-sm">
                  {[
                    { label: "Commodity", value: `${col.commodity} — ${col.qty}`, cls: "text-white/65" },
                    { label: "Grade", value: col.grade, cls: "text-cream font-medium" },
                    { label: "Face Value", value: col.faceValue, cls: "text-teal font-medium" },
                    { label: "Last Verified", value: col.lastVerified, cls: "text-white/40 font-mono text-xs" },
                  ].map((field) => (
                    <div key={field.label}>
                      <p className="text-white/25 text-xs mb-0.5">{field.label}</p>
                      <p className={field.cls}>{field.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
