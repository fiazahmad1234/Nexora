import React, { useMemo, useState } from 'react';

const REGIONS = [
  { id: 'all', label: 'All 48' },
  { id: 'high', label: 'High Demand' },
  { id: 'priority', label: 'Priority' },
  { id: 'open', label: 'Open' },
];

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
    pill: 'border-[#f97316]/40 bg-[#f97316]/12 text-[#fdba74]',
    dot: 'bg-[#f97316]',
  },
  priority: {
    pill: 'border-teal-400/40 bg-teal-400/12 text-teal-200',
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
  const [hoveredCode, setHoveredCode] = useState(null);

  const activeCode = hoveredCode || selectedCode;

  const activeState = useMemo(
    () => STATE_TILES.find((s) => s.code === activeCode) || STATE_TILES[0],
    [activeCode]
  );

  const selectedState = useMemo(
    () => STATE_TILES.find((s) => s.code === selectedCode) || STATE_TILES[0],
    [selectedCode]
  );

  const filteredStates = useMemo(
    () =>
      regionFilter === 'all'
        ? STATE_TILES
        : STATE_TILES.filter((s) => s.region === regionFilter),
    [regionFilter]
  );

  const summary = useMemo(() => {
    const activeStates = STATE_TILES.length;
    const totalLoads = STATE_TILES.reduce((sum, s) => sum + s.loads, 0);
    const highCount = STATE_TILES.filter((s) => s.region === 'high').length;
    const priorityCount = STATE_TILES.filter((s) => s.region === 'priority').length;
    return { activeStates, totalLoads, highCount, priorityCount };
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#06182c] py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-teal-500/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#f97316]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-5">
        {/* Header + Filter Controls */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-teal-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Overall USA Dispatch Status
            </div>
            <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              Nationwide corridor health{' '}
              <span className="text-teal-300">across 48 states.</span>
            </h2>
          </div>

          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegionFilter(r.id)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition ${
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
        <div className="mb-5 grid grid-cols-2 gap-2.5 sm:mb-6 sm:grid-cols-4 sm:gap-3">
          <div className="rounded-xl border border-white/10 bg-[#092238]/85 px-3.5 py-3 sm:px-4 sm:py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Network Status
            </div>
            <div className="mt-1 flex items-center gap-2 text-base font-extrabold text-emerald-300 sm:text-lg">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Optimal
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/85 px-3.5 py-3 sm:px-4 sm:py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Active Loads Pool
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-white sm:text-lg">
              {summary.totalLoads.toLocaleString()}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/85 px-3.5 py-3 sm:px-4 sm:py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              High-Demand States
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-[#fdba74] sm:text-lg">
              {summary.highCount} / {summary.activeStates}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#092238]/85 px-3.5 py-3 sm:px-4 sm:py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Cold-Chain Priority
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-teal-300 sm:text-lg">
              {summary.priorityCount} states
            </div>
          </div>
        </div>

        {/* Main Board + Selected State Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Interactive USA Map */}
          <div className="relative rounded-2xl border border-white/12 bg-gradient-to-b from-[#08223a]/95 to-[#06182c]/95 p-3.5 shadow-2xl shadow-black/40 backdrop-blur-xl lg:col-span-8 sm:p-5">
            {/* Active State Readout (Always visible on mobile tap & desktop hover) */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#051424]/75 px-3 py-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5 font-mono">
                <span className="text-slate-400">State:</span>
                <span className="font-bold text-teal-200">
                  {activeState.name} ({activeState.code})
                </span>
                <span className="text-slate-500">•</span>
                <span className="font-bold text-[#fdba74]">{activeState.rate}</span>
              </div>

              <div className="flex items-center gap-2.5 text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#f97316]" /> High
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-teal-400" /> Cold
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-sky-400" /> Open
                </span>
              </div>
            </div>

            {/* Mobile/Tablet: Fit-to-screen tiles with full state name */}
            <div className="grid grid-cols-3 gap-2 md:hidden">
              {filteredStates.map((state) => {
                const isSelected = state.code === selectedCode;
                const style = REGION_STYLE[state.region];

                return (
                  <button
                    key={state.code}
                    type="button"
                    onClick={() => {
                      setSelectedCode(state.code);
                      setHoveredCode(state.code);
                    }}
                    className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition ${
                      isSelected
                        ? 'border-teal-200 bg-[#113b5c] ring-2 ring-teal-300/60'
                        : `${style.pill} hover:border-white/50`
                    }`}
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[11px] font-extrabold text-white">
                      <span>{state.code}</span>
                      <span className="text-[9px] text-slate-200/80">{state.loads} ld</span>
                    </div>
                    <span className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-white">
                      {state.name}
                    </span>
                    <span className="mt-0.5 font-mono text-[9px] text-teal-200">
                      {state.rate}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop: 11-column US Map Grid with hover tooltip */}
            <div className="hidden grid-cols-11 gap-1.5 md:grid">
              {STATE_TILES.map((state) => {
                const matchesFilter =
                  regionFilter === 'all' || state.region === regionFilter;
                const isSelected = state.code === selectedCode;
                const isHovered = state.code === hoveredCode;
                const style = REGION_STYLE[state.region];

                return (
                  <button
                    key={state.code}
                    type="button"
                    title={`${state.name} (${state.code}) — ${state.status} • ${state.rate}`}
                    aria-label={`${state.name}, ${state.status}, ${state.rate}, ${state.loads} active loads`}
                    onMouseEnter={() => setHoveredCode(state.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    onFocus={() => setHoveredCode(state.code)}
                    onBlur={() => setHoveredCode(null)}
                    onClick={() => setSelectedCode(state.code)}
                    style={{ gridColumn: state.col, gridRow: state.row }}
                    className={`group relative flex h-14 flex-col items-center justify-center rounded-lg border px-1 text-center transition duration-150 ${
                      isSelected
                        ? 'z-10 border-teal-200 bg-[#113b5c] ring-2 ring-teal-300/60'
                        : isHovered
                          ? 'z-20 -translate-y-0.5 border-white/80 bg-[#0e324e] shadow-lg shadow-black/40'
                          : matchesFilter
                            ? `${style.pill} hover:border-white/50 hover:bg-white/10`
                            : 'border-white/5 bg-white/[0.02] opacity-30'
                    }`}
                  >
                    <span className="font-mono text-xs font-extrabold tracking-tight text-white">
                      {state.code}
                    </span>
                    <span className="mt-0.5 font-mono text-[9px] text-slate-300/85">
                      {state.loads} ld
                    </span>

                    <span className="pointer-events-none absolute -top-9 left-1/2 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-teal-300/40 bg-[#04111f] px-2.5 py-1 font-sans text-[11px] font-bold text-white shadow-xl group-hover:block group-focus-visible:block">
                      {state.name}
                      <span className="ml-1.5 font-mono text-[10px] font-semibold text-teal-300">
                        {state.rate}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected State Status Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-teal-400/25 bg-gradient-to-br from-[#0c2d48]/95 via-[#092339]/95 to-[#06182c] p-4 shadow-2xl shadow-black/40 lg:col-span-4 sm:p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
                  State Telemetry
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                    REGION_STYLE[selectedState.region].pill
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      REGION_STYLE[selectedState.region].dot
                    }`}
                  />
                  {selectedState.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
                {selectedState.name}{' '}
                <span className="font-mono text-sm text-slate-400 sm:text-base">
                  ({selectedState.code})
                </span>
              </h3>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 font-mono text-xs sm:mt-5 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Primary Corridor</span>
                  <span className="font-bold text-white">{selectedState.hub}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Avg. Spot Rate</span>
                  <span className="font-extrabold text-[#f97316]">
                    {selectedState.rate}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Open Loads</span>
                  <span className="font-bold text-teal-300">
                    {selectedState.loads} active
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate?.('book')}
              className="mt-5 w-full rounded-xl bg-[#f97316] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-950/30 transition hover:bg-[#ea580c] sm:mt-6"
            >
              Book {selectedState.name} Corridor →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}