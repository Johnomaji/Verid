"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const MOCK_RECEIPTS = [
  { id: "RCP-001", mint: "7xKX...3rPq", commodity: "Cocoa", qty: "24,500 kg", valueUsd: "$61,250", encumbered: "70%", encumberedNum: 70, expires: "2026-09-25", status: "ACTIVE" },
  { id: "RCP-002", mint: "9mZL...8fNw", commodity: "Sesame", qty: "12,000 kg", valueUsd: "$18,000", encumbered: "0%", encumberedNum: 0, expires: "2026-08-10", status: "AVAILABLE" },
];

const STATUS_PILL: Record<string, string> = {
  ACTIVE: "pill-amber",
  AVAILABLE: "pill-teal",
  EXPIRED: "pill-red",
};

const STATS = [
  { label: "Active Receipts", value: "2" },
  { label: "Total Value", value: "$79,250" },
  { label: "Collateral Used", value: "$42,875" },
  { label: "Available to Borrow", value: "$13,413" },
];

export default function WarehouseDashboard() {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<"receipts" | "liens">("receipts");

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-8 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-amber/10 blur-[60px] rounded-full scale-150" />
          <div className="relative w-20 h-20 rounded-2xl bg-amber/[0.08] border border-amber/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-amber">
              <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="max-w-sm">
          <h2 className="font-display font-bold text-cream text-2xl mb-3">Warehouse Portal</h2>
          <p className="text-white/45 text-sm leading-[1.7] mb-8">
            Connect your wallet to manage receipt tokens and view collateral positions.
          </p>
          <WalletMultiButton style={{ background: "#F5A623", color: "#0A1628", fontWeight: 700, borderRadius: "10px", width: "100%", justifyContent: "center" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[0.65rem] text-amber uppercase tracking-[0.18em] block mb-1.5">Warehouse Portal</span>
          <h1 className="font-display font-extrabold text-cream text-2xl leading-tight tracking-tight mb-1">
            Receipt Management
          </h1>
          <p className="font-mono text-[0.72rem] text-white/30">
            {publicKey?.toBase58().slice(0, 8)}…{publicKey?.toBase58().slice(-6)}
          </p>
        </div>
        <button
          className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 text-[0.84rem] font-semibold rounded-xl border border-amber/25 bg-amber/[0.08] text-amber hover:bg-amber/[0.14] hover:border-amber/40 transition-all duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Request Inspection
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="bg-navy-light border border-white/[0.07] rounded-2xl p-5 transition-all duration-300 hover:border-amber/15">
            <div className="font-display font-bold text-amber text-[1.7rem] leading-none mb-1.5">{s.value}</div>
            <div className="text-[0.76rem] text-white/40 leading-snug">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-white/[0.06]">
        {(["receipts", "liens"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-[0.84rem] font-medium border-b-2 transition-all duration-200 bg-transparent capitalize ${
              activeTab === tab
                ? "text-amber border-amber"
                : "text-white/35 border-transparent hover:text-white/65"
            }`}
          >
            {tab === "receipts" ? "Receipt Tokens" : "Lien Registry"}
          </button>
        ))}
      </div>

      {activeTab === "receipts" && (
        <div className="space-y-3">
          {MOCK_RECEIPTS.map((r) => (
            <div
              key={r.id}
              className="bg-navy-light border border-white/[0.07] rounded-2xl p-6 transition-all duration-300 hover:border-amber/15 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber/[0.08] border border-amber/15 flex items-center justify-center flex-shrink-0">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" className="text-amber">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-cream font-semibold text-sm">{r.id}</span>
                      <span className={STATUS_PILL[r.status]}>{r.status}</span>
                    </div>
                    <p className="font-mono text-[0.68rem] text-white/25 mb-2">{r.mint}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-white/45">
                      <span>{r.commodity}</span>
                      <span>{r.qty}</span>
                      <span className="text-cream font-medium">{r.valueUsd}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[0.72rem] text-white/35 mb-1">Encumbered</p>
                  <p className="font-display font-bold text-amber text-lg leading-none">{r.encumbered}</p>
                  <p className="font-mono text-[0.67rem] text-white/25 mt-1">Expires {r.expires}</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex justify-between text-[0.7rem] text-white/30 mb-1.5">
                  <span>Collateral Utilization</span>
                  <span>{r.encumbered}</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${r.encumberedNum}%`,
                      background: r.encumberedNum > 0
                        ? "linear-gradient(90deg, #F5A623, #FFD700)"
                        : "transparent",
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-5 mt-5 pt-5 border-t border-white/[0.05]">
                <button className="text-[0.8rem] font-semibold text-amber hover:text-amber/75 transition-colors flex items-center gap-1.5">
                  Pledge as Collateral
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button className="text-[0.8rem] text-white/30 hover:text-white/55 transition-colors">
                  View On-chain
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "liens" && (
        <div className="bg-navy-light border border-white/[0.07] rounded-2xl p-6">
          <p className="text-[0.85rem] text-white/45 mb-6">
            Lien registry shows all active encumbrances against your receipts.
          </p>
          <div className="space-y-1">
            {[
              { id: "RCP-001", name: "Cocoa 24,500 kg", pledged: "$42,875 pledged", status: "ACTIVE LIEN", statusClass: "pill-teal" },
              { id: "RCP-002", name: "Sesame 12,000 kg", pledged: null, status: "No active liens", statusClass: "" },
            ].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-3.5 px-2 rounded-xl transition-colors duration-200 hover:bg-white/[0.02]"
              >
                <div>
                  <span className="text-[0.84rem] text-cream font-medium">{item.id}</span>
                  <span className="text-white/40 text-[0.84rem]"> — {item.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  {item.pledged && (
                    <span className="text-[0.84rem] text-amber font-medium">{item.pledged}</span>
                  )}
                  {item.statusClass ? (
                    <span className={item.statusClass}>{item.status}</span>
                  ) : (
                    <span className="font-mono text-[0.68rem] text-white/25">{item.status}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
