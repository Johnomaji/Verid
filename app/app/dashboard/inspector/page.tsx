"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const MOCK_ATTESTATIONS = [
  { id: "ATT-001", warehouse: "Lagos Cocoa Hub", commodity: "Cocoa", qty: "24,500 kg", grade: "A", status: "VERIFIED", date: "2026-03-25" },
  { id: "ATT-002", warehouse: "Kano Sesame Depot", commodity: "Sesame", qty: "12,000 kg", grade: "B", status: "PENDING", date: "2026-03-27" },
  { id: "ATT-003", warehouse: "Abuja Grain Store", commodity: "Grain", qty: "80,000 kg", grade: "A", status: "DISPUTED", date: "2026-03-20" },
];

const STATUS_PILL: Record<string, string> = {
  VERIFIED: "pill-teal",
  PENDING: "pill-amber",
  DISPUTED: "pill-red",
};

const STATS = [
  { label: "Total Attestations", value: "3" },
  { label: "Verified", value: "1" },
  { label: "Staked (REP)", value: "500" },
  { label: "Slash Count", value: "0" },
];

export default function InspectorDashboard() {
  const { connected, publicKey } = useWallet();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    warehouse: "",
    commodity: "cocoa",
    quantityKg: "",
    grade: "A",
    gpsLat: "",
    gpsLng: "",
    notes: "",
  });

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-8 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-teal/10 blur-[60px] rounded-full scale-150" />
          <div className="relative w-20 h-20 rounded-2xl bg-teal/[0.08] border border-teal/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-teal">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="max-w-sm">
          <h2 className="font-display font-bold text-cream text-2xl mb-3">Inspector Portal</h2>
          <p className="text-white/45 text-sm leading-[1.7] mb-8">
            Connect your wallet to submit and manage attestations for warehouse inventory.
          </p>
          <WalletMultiButton style={{ background: "#00E5A0", color: "#0A1628", fontWeight: 700, borderRadius: "10px", width: "100%", justifyContent: "center" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[0.65rem] text-teal uppercase tracking-[0.18em] block mb-1.5">Inspector Portal</span>
          <h1 className="font-display font-extrabold text-cream text-2xl leading-tight tracking-tight mb-1">
            Attestation Dashboard
          </h1>
          <p className="font-mono text-[0.72rem] text-white/30">
            {publicKey?.toBase58().slice(0, 8)}…{publicKey?.toBase58().slice(-6)}
          </p>
        </div>
        <button
          className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 text-[0.84rem] font-semibold rounded-xl border border-teal/25 bg-teal/[0.08] text-teal hover:bg-teal/[0.14] hover:border-teal/40 transition-all duration-200"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18L18 6M6 6l12 12"/></svg>
              Cancel
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
              New Attestation
            </>
          )}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="bg-navy-light border border-white/[0.07] rounded-2xl p-5 transition-all duration-300 hover:border-teal/15">
            <div className="font-display font-bold text-teal text-[1.7rem] leading-none mb-1.5">{s.value}</div>
            <div className="text-[0.76rem] text-white/40 leading-snug">{s.label}</div>
          </div>
        ))}
      </div>

      {/* New Attestation Form */}
      {showForm && (
        <div className="bg-navy-light border border-teal/15 rounded-2xl p-8 shadow-[0_0_40px_#00E5A008]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-teal/[0.08] border border-teal/15 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-teal" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 className="font-display font-bold text-cream text-lg">Submit New Attestation</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                Warehouse Name
              </label>
              <input
                className="input-field"
                placeholder="e.g. Lagos Cocoa Hub"
                value={form.warehouse}
                onChange={e => setForm({ ...form, warehouse: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                Commodity
              </label>
              <select
                className="input-field"
                value={form.commodity}
                onChange={e => setForm({ ...form, commodity: e.target.value })}
              >
                <option value="cocoa">Cocoa</option>
                <option value="sesame">Sesame</option>
                <option value="grain">Grain</option>
                <option value="coffee">Coffee</option>
              </select>
            </div>
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                Quantity (kg)
              </label>
              <input
                className="input-field"
                type="number"
                placeholder="e.g. 24500"
                value={form.quantityKg}
                onChange={e => setForm({ ...form, quantityKg: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                Quality Grade
              </label>
              <select
                className="input-field"
                value={form.grade}
                onChange={e => setForm({ ...form, grade: e.target.value })}
              >
                <option value="A">Grade A</option>
                <option value="B">Grade B</option>
                <option value="C">Grade C</option>
              </select>
            </div>
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                GPS Latitude
              </label>
              <input
                className="input-field"
                placeholder="e.g. 6.5244"
                value={form.gpsLat}
                onChange={e => setForm({ ...form, gpsLat: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                GPS Longitude
              </label>
              <input
                className="input-field"
                placeholder="e.g. 3.3792"
                value={form.gpsLng}
                onChange={e => setForm({ ...form, gpsLng: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[0.72rem] text-white/40 font-mono uppercase tracking-widest mb-2">
                Upload Inspection Photos
              </label>
              <div className="border border-dashed border-white/[0.12] rounded-xl p-8 text-center hover:border-teal/25 hover:bg-teal/[0.02] transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto mb-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/30">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                  </svg>
                </div>
                <p className="text-white/35 text-sm">Drop photos here or click to upload</p>
                <p className="text-white/20 text-xs mt-1 font-mono">Will be stored on IPFS</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-7 pt-7 border-t border-white/[0.05]">
            <button className="btn-primary">Submit & Sign On-Chain</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Attestation list */}
      <div>
        <h3 className="font-display font-bold text-cream text-[1rem] mb-4">Recent Attestations</h3>
        <div className="space-y-2.5">
          {MOCK_ATTESTATIONS.map((att) => (
            <div
              key={att.id}
              className="bg-navy-light border border-white/[0.07] rounded-2xl px-6 py-4 flex items-center justify-between gap-4 flex-wrap transition-all duration-300 hover:border-teal/15 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-teal/[0.06] border border-teal/10 flex items-center justify-center flex-shrink-0">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-teal/60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-[0.68rem] text-white/30">{att.id}</span>
                  </div>
                  <p className="text-cream text-sm font-medium">{att.warehouse}</p>
                  <p className="text-white/35 text-xs mt-0.5">{att.commodity} · {att.qty} · Grade {att.grade}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.68rem] text-white/25">{att.date}</span>
                <span className={STATUS_PILL[att.status]}>{att.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
