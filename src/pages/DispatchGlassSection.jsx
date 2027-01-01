import React, { useMemo, useState } from 'react';

const REGIONS = [
  { id: 'all', label: 'All 48 States' },
  { id: 'high', label: 'High Demand' },
  { id: 'priority', label: 'Priority Cold' },
  { id: 'open', label: 'Open / Flatbed' },
];

// Compact grid coordinates for a clean, readable US coverage board
const STATE_TILES = [
  { code: 'WA', name: 'Washington', region: 'priority', status: 'Priority', rate: '$3.10/mi', hub: 'SEA → PDX', loads: 42, col: 1, row: 1 },
  { code: 'MT', name: 'Montana', region: 'open', status: 'Open', rate: '$2.95/mi', hub: 'BIL → DEN', loads: 14, col: 3, row: 1 },
  { code: 'ND', name: 'North Dakota', region: 'open', status: 'Open', rate: '$2.65/mi', hub: 'FAR → MSP', loads: 11, col: 5, row: 1 },
  { code: 'MN', name: 'Minnesota', region: 'priority', status: 'Priority', rate: '$2.85/mi', hub: 'MSP → CHI', loads: 31, col: 6, row: 1 },
  { code: 'WI', name: 'Wisconsin', region: 'high', status: 'High Demand', rate: '$2.72/mi', hub: 'MKE → ORD', loads: 28, col: 7, row: 1 },
  { code: 'MI', name: 'Michigan', region: 'high', status: 'High Demand', rate: '$2.68/mi', hub: 'DTW → TOL', loads: 35, col: 8, row: 1 },
  { code: 'NY', name: 'New York', region: 'high', status: 'High Demand', rate: '$2.92/mi', hub: 'BUF → EWR', loads: 44, col: 10, row: 1 },
  { code: 'ME', name: 'Maine', region: 'open', status: 'Open', rate: '$2.55/mi', hub: 'PWM → BOS', loads: 9, col: 11, row: 1 },

  { code: 'OR', name: 'Oregon', region: 'open', status: 'Open', rate: '$2.98/mi', hub: 'PDX → SAC', loads: 24, col: 1, row: 2 },
  { code: 'ID', name: 'Idaho', region: 'open', status: 'Open', rate: '$2.80/mi', hub: 'BOI → SLC', loads: 16, col: 2, row: 2 },
  { code: 'WY', name: 'Wyoming', region: 'open', status: 'Open', rate: '$2.75/mi', hub: 'CYS → DEN', loads: 12, col: 3, row: 2 },
  { code: 'SD', name: 'South Dakota', region: 'open', status: 'Open', rate: '$2.60/mi', hub: 'FSD → OMA', loads: 10, col: 5, row: 2 },
  { code: 'IA', name: 'Iowa', region: 'priority', status: 'Priority', rate: '$2.74/mi', hub: 'DSM → CHI', loads: 22, col: 6, row: 2 },
  { code: 'IL', name: 'Illinois', region: 'high', status: 'High Demand', rate: '$3.08/mi', hub: 'CHI → STL', loads: 68, col: 7, row: 2 },
  { code: 'IN', name: 'Indiana', region: 'high', status: 'High Demand', rate: '$2.70/mi', hub: 'IND → CVG', loads: 37, col: 8, row: 2 },
  { code: 'OH', name: 'Ohio', region: 'high', status: 'High Demand', rate: '$2.76/mi', hub: 'CMH → PIT', loads: 46, col: 9, row: 2 },
  { code: 'PA', name: 'Pennsylvania', region: 'high', status: 'High Demand', rate: '$2.88/mi', hub: 'PHL → ABE', loads: 51, col: 10, row: 2 },
  { code: 'MA', name: 'Massachusetts', region: 'priority', status: 'Priority', rate: '$3.02/mi', hub: 'BOS → HFD', loads: 26, col: 11, row: 2 },

  { code: 'CA', name: 'California', region: 'priority', status: 'Priority', rate: '$3.35/mi', hub: 'LAX → OAK', loads: 94, col: 1, row: 3 },
  { code: 'NV', name: 'Nevada', region: 'open', status: 'Open', rate: '$2.94/mi', hub: 'LAS → RNO', loads: 21, col: 2, row: 3 },
  { code: 'UT', name: 'Utah', region: 'open', status: 'Open', rate: '$2.82/mi', hub: 'SLC → LAS', loads: 23, col: 3, row: 3 },
  { code: 'CO', name: 'Colorado', region: 'priority', status: 'Priority', rate: '$2.90/mi', hub: 'DEN → ABQ', loads: 33, col: 4, row: 3 },
  { code: 'NE', name: 'Nebraska', region: 'open', status: 'Open', rate: '$2.64/mi', hub: 'OMA → KC', loads: 19, col: 5, row: 3 },
  { code: 'MO', name: 'Missouri', region: 'high', status: 'High Demand', rate: '$2.69/mi', hub: 'STL → MEM', loads: 34, col: 6, row: 3 },
  { code: 'KY', name: 'Kentucky', region: 'high', status: 'High Demand', rate: '$2.73/mi', hub: 'SDF → BNA', loads: 29, col: 7, row: 3 },
  { code: 'WV', name: 'West Virginia', region: 'open', status: 'Open', rate: '$2.66/mi', hub: 'CRW → CLT', loads: 12, col: 8, row: 3 },
  { code: 'VA', name: 'Virginia', region: 'high', status: 'High Demand', rate: '$2.79/mi', hub: 'RIC → CLT', loads: 38, col: 9, row: 3 },
  { code: 'MD', name: 'Maryland', region: 'high', status: 'High Demand', rate: '$2.86/mi', hub: 'BWI → PHL', loads: 27, col: 10, row: 3 },
  { code: 'NJ', name: 'New Jersey', region: 'high', status: 'High Demand', rate: '$3.05/mi', hub: 'EWR → PHL', loads: 54, col: 11, row: 3 },

  { code: 'AZ', name: 'Arizona', region: 'open', status: 'Open', rate: '$3.12/mi', hub: 'PHX → LAX', loads: 41, col: 2, row: 4 },
  { code: 'NM', name: 'New Mexico', region: 'open', status: 'Open', rate: '$2.84/mi', hub: 'ABQ → ELP', loads: 18, col: 3, row: 4 },
  { code: 'KS', name: 'Kansas', region: 'open', status: 'Open', rate: '$2.62/mi', hub: 'ICT → DAL', loads: 20, col: 5, row: 4 },
  { code: 'AR', name: 'Arkansas', region: 'open', status: 'Open', rate: '$2.58/mi', hub: 'LIT → MEM', loads: 17, col: 6, row: 4 },
  { code: 'TN', name: 'Tennessee', region: 'high', status: 'High Demand', rate: '$2.81/mi', hub: 'MEM → ATL', loads: 49, col: 7, row: 4 },
  { code: 'NC', name: 'North Carolina', region: 'high', status: 'High Demand', rate: '$2.77/mi', hub: 'CLT → GSO', loads: 45, col: 9, row: 4 },
  { code: 'SC', name: 'South Carolina', region: 'open', status: 'Open', rate: '$2.67/mi', hub: 'CHS → SAV', loads: 25, col: 10, row: 4 },

  { code: 'TX', name: 'Texas', region: 'high', status: 'High Demand', rate: '$3.18/mi', hub: 'DAL → HOU', loads: 112, col: 4, row: 5 },
  { code: 'OK', name: 'Oklahoma', region: 'open', status: 'Open', rate: '$2.68/mi', hub: 'OKC → DAL', loads: 23, col: 5, row: 5 },
  { code: 'LA', name: 'Louisiana', region: 'priority', status: 'Priority', rate: '$2.89/mi', hub: 'MSY → HOU', loads: 29, col: 6, row: 5 },
  { code: 'MS', name: 'Mississippi', region: 'open', status: 'Open', rate: '$2.54/mi', hub: 'JAN → BHM', loads: 15, col: 7, row: 5 },
  { code: 'AL', name: 'Alabama', region: 'open', status: 'Open', rate: '$2.63/mi', hub: 'BHM → ATL', loads: 27, col: 8, row: 5 },
  { code: 'GA', name: 'Georgia', region: 'high', status: 'High Demand', rate: '$2.95/mi', hub: 'ATL → SAV', loads: 79, col: 9, row: 5 },
  { code: 'FL', name: 'Florida', region: 'priority', status: 'Priority', rate: '$2.74/mi', hub: 'MIA → JAX', loads: 63, col: 10, row: 5 },
];

const REGION_STYLE = {
  high: {
    pill: 'border-[#f97316]/45 bg-[#f97316]/15 text-[#fdba74]',
    dot: 'bg-[#f97316]',
  },
  priority: {
    pill: 'border-teal-400/45 bg-teal-400/15 text-teal-200',
    dot: 'bg-teal-400',
  },
  open: {
    pill: 'border-sky-400/35 bg-sky-400/10 text-sky-200',
    dot: 'bg-sky-400',
  },
};

export default function UsaCoverageMap({ onNavigate }) {
  const [regionFilter, setRegionFilter] = useState('all');
  const [selectedCode, setSelectedCode] = useState('TX');

  const selectedState = useMemo(
    () => STATE_TILES.find((s) => s.code === selectedCode) || STATE_TILES[0],
    [selectedCode]
  );

  const summary = useMemo(() => {
    const activeStates = STATE_TILES.length;
    const totalLoads = STATE_TILES.reduce((sum, s) => sum + s.loads, 0);
    const highCount = STATE_TILES.filter((s) => s.region === 'high').length;
    const priorityCount = STATE_TILES.filter((s) => s.region === 'priority').length;
    return { activeStates, totalLoads, highCount, priorityCount };
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#06182c] py-16 text-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-teal-500/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#f97316]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Header + Filter Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-teal-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Overall USA Dispatch Status
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Nationwide corridor health{' '}
              <span className="text-teal-300">across 48 states.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegionFilter(r.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  regionFilter === r.id
                    ? 'bg-[#f97316] text-white shadow-md shadow-orange-950/30'
                    : 'border border-white/12 bg-white/[0.04] text-slate-300 hover:border-teal-400/40 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top Overall KPI Strip */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#092238]/80 px-4 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Network Status
            </div>
            <div className="mt-1 flex items-center gap-2 text-lg font-extrabold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Optimal
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/80 px-4 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Active Loads Pool
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-white">
              {summary.totalLoads.toLocaleString()}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/80 px-4 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              High-Demand States
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-[#fdba74]">
              {summary.highCount} / {summary.activeStates}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/80 px-4 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Cold-Chain Priority
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-teal-300">
              {summary.priorityCount} states
            </div>
          </div>
        </div>

        {/* Main Board + Selected State Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive USA Tile Map */}
          <div className="overflow-x-auto rounded-2xl border border-white/12 bg-[#071e33]/90 p-4 shadow-2xl shadow-black/35 backdrop-blur-xl lg:col-span-8 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="font-mono uppercase tracking-wider">
                Click any state tile to inspect live status
              </span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#f97316]" /> High Demand
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-teal-400" /> Priority
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-sky-400" /> Open
                </span>
              </div>
            </div>

            <div className="grid min-w-[540px] grid-cols-11 gap-1.5">
              {STATE_TILES.map((state) => {
                const matchesFilter =
                  regionFilter === 'all' || state.region === regionFilter;
                const isSelected = state.code === selectedState.code;
                const style = REGION_STYLE[state.region];

                return (
                  <button
                    key={state.code}
                    type="button"
                    onClick={() => setSelectedCode(state.code)}
                    style={{ gridColumn: state.col, gridRow: state.row }}
                    className={`group flex h-14 flex-col items-center justify-center rounded-lg border px-1 text-center transition ${
                      isSelected
                        ? 'z-10 scale-[1.04] border-white bg-[#103857] ring-2 ring-teal-300/70'
                        : matchesFilter
                          ? `${style.pill} hover:border-white/60 hover:bg-white/10`
                          : 'border-white/5 bg-white/[0.02] opacity-30'
                    }`}
                  >
                    <span className="font-mono text-xs font-extrabold text-white">
                      {state.code}
                    </span>
                    <span className="mt-0.5 font-mono text-[9px] opacity-80">
                      {state.loads} ld
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected State Status Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-teal-400/25 bg-gradient-to-br from-[#0b2a43]/90 to-[#071b32]/95 p-5 shadow-2xl shadow-black/40 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
                  State Telemetry
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                    REGION_STYLE[selectedState.region].pill
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${REGION_STYLE[selectedState.region].dot}`} />
                  {selectedState.status}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-white">
                {selectedState.name}{' '}
                <span className="font-mono text-base text-slate-400">
                  ({selectedState.code})
                </span>
              </h3>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Primary Corridor</span>
                  <span className="font-bold text-white">{selectedState.hub}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Avg. Spot Rate</span>
                  <span className="font-extrabold text-[#f97316]">{selectedState.rate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Open Loads</span>
                  <span className="font-bold text-teal-300">{selectedState.loads} active</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate?.('book')}
              className="mt-6 w-full rounded-xl bg-[#f97316] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-950/30 transition hover:bg-[#ea580c]"
            >
              Book {selectedState.code} Corridor →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}