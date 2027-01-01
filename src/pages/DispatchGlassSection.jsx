import React, { useEffect, useState } from 'react';

const FLEET_UNITS = [
  {
    id: 'dry-van',
    name: '53ft Dry Van',
    plate: 'NX-5300-DV',
    lane: 'DAL → ATL',
    distance: '781 mi',
    rpm: '$2.78/mi',
    gross: '$2,171',
    payload: '45,000 lbs',
    tag: 'High Demand',
    bodyStyle: 'van',
  },
  {
    id: 'reefer',
    name: 'Reefer Cold Chain',
    plate: 'NX-5310-RF',
    lane: 'CHI → LAX',
    distance: '2,015 mi',
    rpm: '$3.35/mi',
    gross: '$6,750',
    payload: '-10°F • 42k lbs',
    tag: 'Priority',
    bodyStyle: 'reefer',
  },
  {
    id: 'flatbed',
    name: '48ft Flatbed',
    plate: 'NX-4800-FB',
    lane: 'HOU → PHX',
    distance: '1,175 mi',
    rpm: '$3.45/mi',
    gross: '$4,054',
    payload: '48,000 lbs',
    tag: 'Open',
    bodyStyle: 'flatbed',
  },
  {
    id: 'box-truck',
    name: '26ft Box Truck',
    plate: 'NX-2600-BX',
    lane: 'ORD → DTW',
    distance: '283 mi',
    rpm: '$2.35/mi',
    gross: '$665',
    payload: 'Liftgate • 10k lbs',
    tag: 'Dedicated',
    bodyStyle: 'box',
  },
  {
    id: 'power-only',
    name: 'Power Only',
    plate: 'NX-0091-PO',
    lane: 'SAV → MEM',
    distance: '528 mi',
    rpm: '$2.42/mi',
    gross: '$1,278',
    payload: 'Drop & Hook',
    tag: 'Fast Turn',
    bodyStyle: 'tractor',
  },
];

function TruckSilhouette({ kind, className = '' }) {
  return (
    <svg
      viewBox="0 0 220 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M211 49L220 44V58L211 54V49Z" fill="#fdba74" fillOpacity="0.55" />
      <path
        d="M154 24H184C191 24 196 28 200 35L211 49C213 52 213 56 211 58H154V24Z"
        fill="currentColor"
        fillOpacity="0.95"
      />
      <path d="M174 30H188L196 42H174V30Z" fill="#071b32" fillOpacity="0.65" />

      {kind === 'flatbed' ? (
        <>
          <rect x="10" y="48" width="140" height="8" rx="2" fill="currentColor" />
          <rect x="24" y="34" width="46" height="14" rx="2" fill="currentColor" fillOpacity="0.55" />
          <rect x="78" y="28" width="58" height="20" rx="2" fill="currentColor" fillOpacity="0.72" />
        </>
      ) : kind === 'box' ? (
        <rect x="52" y="20" width="98" height="38" rx="5" fill="currentColor" fillOpacity="0.86" />
      ) : kind === 'tractor' ? (
        <rect x="126" y="46" width="28" height="10" rx="2" fill="currentColor" fillOpacity="0.55" />
      ) : (
        <rect x="10" y="14" width="140" height="44" rx="6" fill="currentColor" fillOpacity="0.88" />
      )}

      {kind === 'reefer' && (
        <g stroke="#071b32" strokeOpacity="0.35" strokeWidth="2">
          <line x1="34" y1="18" x2="34" y2="54" />
          <line x1="58" y1="18" x2="58" y2="54" />
          <line x1="82" y1="18" x2="82" y2="54" />
          <line x1="106" y1="18" x2="106" y2="54" />
          <line x1="130" y1="18" x2="130" y2="54" />
        </g>
      )}
      {kind === 'van' && (
        <g stroke="#071b32" strokeOpacity="0.25" strokeWidth="1.5">
          <line x1="14" y1="26" x2="146" y2="26" />
          <line x1="14" y1="38" x2="146" y2="38" />
        </g>
      )}

      {[38, 66, 126, 174, 198].map((cx) =>
        (kind === 'box' && cx < 60) || (kind === 'tractor' && cx < 130) ? null : (
          <g key={cx}>
            <circle cx={cx} cy="58" r="10" fill="#071b32" stroke="currentColor" strokeWidth="2.5" />
            <circle cx={cx} cy="58" r="3.8" fill="currentColor" fillOpacity="0.85" />
          </g>
        )
      )}
    </svg>
  );
}

const CYCLE_MS = 3800;

export default function DispatchGlassSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FLEET_UNITS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const unit = FLEET_UNITS[activeIdx];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#06182c] py-20 text-white">
      <style>{`
        @keyframes nxTruckMove {
          0% { transform: translateX(-110%); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateX(110%); opacity: 0; }
        }
        @keyframes nxRoad {
          from { background-position: 0 0; }
          to { background-position: -140px 0; }
        }
        @keyframes nxBar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .nx-truck-move {
          animation: nxTruckMove ${CYCLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .nx-road {
          background-image: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.28) 0 24px,
            transparent 24px 48px
          );
          animation: nxRoad 1.2s linear infinite;
        }
        .nx-bar {
          transform-origin: left center;
          animation: nxBar ${CYCLE_MS}ms linear forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .nx-truck-move, .nx-road, .nx-bar { animation: none !important; }
        }
      `}</style>

      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-teal-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
              Live Fleet Command
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Equipment rotating on <span className="text-teal-300">active lanes.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('book')}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#f97316] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#ea580c] sm:self-auto"
          >
            Book {unit.name} <span>→</span>
          </button>
        </div>

        {/* Balanced 2-Column Glass Grid */}
        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: Clean Equipment Selector List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {FLEET_UNITS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                    isActive
                      ? 'border-teal-400/50 bg-[#0b2a43]/90 shadow-lg shadow-black/25'
                      : 'border-white/10 bg-[#092036]/60 hover:border-white/25 hover:bg-[#0b263d]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-[#f97316]' : 'bg-white/20 group-hover:bg-teal-400/60'
                        }`}
                      />
                      <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {item.name}
                      </span>
                    </div>
                    <span className="mt-0.5 block pl-4 font-mono text-[11px] text-slate-400">
                      {item.lane} • {item.payload}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className={`block font-mono text-sm font-extrabold ${isActive ? 'text-teal-300' : 'text-slate-300'}`}>
                      {item.rpm}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#fdba74]">
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sleek Moving Truck Glass Display */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-400/20 bg-gradient-to-br from-[#0b2a43]/85 via-[#092238]/85 to-[#071b32]/95 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/60 to-transparent" />

              {/* Top Row */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
                    {unit.plate} • {unit.tag}
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold text-white">
                    {unit.name}
                  </h3>
                </div>

                <div className="rounded-lg border border-white/15 bg-[#06182c]/70 px-3 py-1.5 text-right font-mono">
                  <div className="text-xs font-bold text-[#fdba74]">{unit.lane}</div>
                  <div className="text-[10px] text-slate-400">{unit.distance}</div>
                </div>
              </div>

              {/* Moving Truck Stage */}
              <div className="relative my-7 h-28 overflow-hidden rounded-xl border border-white/10 bg-[#051424]/80">
                <div className="pointer-events-none absolute inset-x-0 top-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div
                  key={unit.id}
                  className="nx-truck-move absolute inset-x-0 bottom-3.5 flex justify-center"
                >
                  <TruckSilhouette
                    kind={unit.bodyStyle}
                    className="h-16 w-60 text-teal-300 drop-shadow-[0_8px_16px_rgba(45,212,191,0.35)]"
                  />
                </div>

                <div className="nx-road absolute inset-x-0 bottom-2 h-[2px] opacity-65" />
              </div>

              {/* Bottom Telemetry Row */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Payload
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold text-white">
                    {unit.payload}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Est. Gross
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-white">
                    {unit.gross}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Target Rate
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-extrabold tabular-nums text-[#f97316]">
                    {unit.rpm}
                  </span>
                </div>
              </div>

              {/* Auto-cycle Progress Bar */}
              {!paused && (
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                  <div
                    key={unit.id}
                    className="nx-bar h-full bg-gradient-to-r from-teal-400 to-[#f97316]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}