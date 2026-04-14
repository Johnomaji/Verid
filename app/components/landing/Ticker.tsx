const ITEMS = [
  { text: "Verify",               highlight: true  },
  { text: "Mint",                 highlight: true  },
  { text: "Lend",                 highlight: true  },
  { text: "Repeat",               highlight: true  },
  { text: "Solana",               highlight: false },
  { text: "SPL Tokens",           highlight: false },
  { text: "USDC",                 highlight: false },
  { text: "Pyth Oracles",         highlight: false },
  { text: "Anchor Framework",     highlight: false },
  { text: "KYC / KYB",            highlight: false },
  { text: "UNCITRAL",             highlight: false },
  { text: "GPS Attestation",      highlight: false },
  { text: "Lien Registry",        highlight: false },
  { text: "RWA Protocol",         highlight: false },
  { text: "Warehouse Receipts",   highlight: false },
];

// Duplicate for seamless loop
const TRACK = [...ITEMS, ...ITEMS];

export default function Ticker() {
  return (
    <div className="relative border-y border-white/[0.04] overflow-hidden py-3.5 group">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

      <div className="flex animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]">
        {TRACK.map((item, i) => (
          <div key={i} className="flex items-center flex-shrink-0">
            <span
              className={`font-mono text-[0.65rem] uppercase tracking-widest px-5 whitespace-nowrap ${
                item.highlight ? "text-teal font-semibold" : "text-white/25"
              }`}
            >
              {item.text}
            </span>
            <span className="text-white/10 text-[0.45rem]">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
