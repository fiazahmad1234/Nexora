import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const HERO_IMAGE =
  'https://www.tslogisticsgrp.com/hs-fs/hubfs/AI-Generated%20Media/Images/A%20clip%20of%20a%20class%208%20truck%20with%20a%2053%20dry%20van%20trailer%20driving%20down%20the%20highway-1.png?name=A+clip+of+a+class+8+truck+with+a+53+dry+van+trailer+driving+down+the%20highway-1.png&width=1024';

const EQUIPMENT_LIST = [
  {
    code: 'CV-01',
    category: 'light',
    title: 'Cargo Van Express',
    dispatchFee: '6% / load (or $175/wk)',
    marketRpm: '$1.45 – $2.10 / mi',
    payload: 'Up to 3,500 lbs',
    image: 'https://rentingamma.com/assets/img/vehicles/furgoneta.png',
    desc: 'Expedited parcels, business deliveries, auto parts, and same-day regional freight with flexible pickup and delivery.',
  },
  {
    code: 'DV-53',
    category: 'van',
    title: 'Dry Van (53ft)',
    dispatchFee: '5% / load (or $225/wk)',
    marketRpm: '$2.15 – $2.90 / mi',
    payload: 'Up to 45,000 lbs',
    image: 'https://global-uploads.webflow.com/5f6e2f87a1af80423efc65a0/5fecb0a52221c999e0e28853_iStock-982284972.jpeg',
    desc: 'High-volume general and palletized freight across regional and OTR lanes with minimal deadhead.',
  },
  {
    code: 'RF-53',
    category: 'van',
    title: 'Reefer / Cold Chain (53ft)',
    dispatchFee: '5% / load (or $265/wk)',
    marketRpm: '$2.65 – $3.50 / mi',
    payload: '-20°F to +70°F • Food & Pharma',
    image: 'https://miletruck.com/Heros/solutions/reefer.webp',
    desc: 'Temperature-controlled freight with strict appointment tracking, lumper logs, and detention claims.',
  },
  {
    code: 'FB-48',
    category: 'specialized',
    title: 'Flatbed (48ft / 53ft)',
    dispatchFee: '6% / load (or $285/wk)',
    marketRpm: '$2.85 – $3.95 / mi',
    payload: 'Up to 48,000 lbs • Steel & Lumber',
    image: 'https://lirp.cdn-website.com/455af3b8/dms3rep/multi/opt/iStock-482147526-1920w.jpg',
    desc: 'Open-deck freight with tarp pay, chain/binder load matching, and route-specific rate negotiation.',
  },
  {
    code: 'SD-53',
    category: 'specialized',
    title: 'Step Deck / Drop Deck',
    dispatchFee: '6% / load (or $295/wk)',
    marketRpm: '$3.05 – $4.15 / mi',
    payload: 'Tall Machinery & Equipment',
    image: 'https://cdn.prod.website-files.com/65e64d38b2c210a3baeab3ee/66423cd6dc1e2073ded60f1e_step%20deck%20slide%201.webp',
    desc: 'Lower deck height for oversized industrial units, lifts, and roll-on cargo with permit coordination.',
  },
  {
    code: 'BX-26',
    category: 'light',
    title: 'Box Truck (26ft Liftgate)',
    dispatchFee: '6% / load (or $195/wk)',
    marketRpm: '$1.85 – $2.60 / mi',
    payload: 'Up to 10,000 lbs • Pallet Jack',
    image: 'https://www.americanfleetexchange.com/cdn/shop/files/IMG_2199_1200x1200.jpg?v=1721693506',
    desc: 'Dedicated metro, final-mile, and 300-mile regional lanes with liftgate and inside-delivery pay.',
  },
  {
    code: 'HS-40',
    category: 'light',
    title: 'Hotshot (40ft Gooseneck)',
    dispatchFee: '6% / load (or $215/wk)',
    marketRpm: '$2.30 – $3.20 / mi',
    payload: 'Partial & Full Express Loads',
    image: 'https://static.wixstatic.com/media/31698f_b0209de8e0b441009b96b509e8e4be33~mv2.png/v1/fill/w_1024%2Ch_1024%2Cal_c%2Cq_90%2Cenc_auto/31698f_b0209de8e0b441009b96b509e8e4be33~mv2.png',
    desc: 'Time-critical oilfield, auto, and construction freight matched for fast turnaround and strong margins.',
  },
  {
    code: 'PO-00',
    category: 'van',
    title: 'Power Only (Hook & Haul)',
    dispatchFee: '5% / load (or $230/wk)',
    marketRpm: '$1.95 – $2.75 / mi',
    payload: 'Drop-and-Hook Trailer Moves',
    image: 'https://images.contentstack.io/v3/assets/bltd6fbf0727eef6ef7/bltbf61f7c76524c80c/605de7ffdfb49b0f38b4bc2b/schneider_power_only_hero.jpg',
    desc: 'Pre-loaded trailer relays, DC shuttles, and intermodal moves designed to maximize daily hours.',
  },
  {
    code: 'CN-53',
    category: 'specialized',
    title: 'Conestoga (Rolling Tarp)',
    dispatchFee: '6% / load (or $300/wk)',
    marketRpm: '$3.00 – $3.90 / mi',
    payload: 'Weather-Sensitive Cargo',
    image: 'https://lirp.cdn-website.com/c9ccb78d/dms3rep/multi/opt/img-3-1920w.jpg',
    desc: 'Enclosed flatbed flexibility with fast loading/unloading and premium weather-protected rates.',
  },
  {
    code: 'RG-00',
    category: 'specialized',
    title: 'Lowboy / RGN Heavy Haul',
    dispatchFee: '7% / load (custom quote)',
    marketRpm: '$4.20+ / mi',
    payload: 'Heavy Earthmovers & Escorts',
    image: 'https://forceheavyhaul.com/images/kenworth-scraper.jpg',
    desc: 'Specialized project freight with superload negotiation, escort coordination, and detention defense.',
  },
];

const ANNOUNCEMENTS = EQUIPMENT_LIST.map((item) => ({
  code: item.code,
  title: item.title,
  rate: item.marketRpm,
  image: item.image,
}));

export default function Header({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-[#071b32]/95 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'shadow-xl shadow-black/35' : 'shadow-md shadow-black/15'
      }`}
    >
      {/* Executive Fleet Ticker Bar */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#051222]">
        <style>{`
          @keyframes nexora-ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .nexora-ticker-track {
            animation: nexora-ticker 52s linear infinite;
            will-change: transform;
          }
          .nexora-ticker-track:hover {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .nexora-ticker-track { animation: none; }
          }
        `}</style>

        {/* Subtle Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#051222] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#051222] to-transparent" />

        <div className="flex h-11 items-center overflow-hidden">
          <div className="nexora-ticker-track flex min-w-max items-center">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex shrink-0 items-center"
                aria-hidden={group === 1 ? true : undefined}
              >
                {ANNOUNCEMENTS.map((item, index) => (
                  <React.Fragment key={`${group}-${item.code}`}>
                    <button
                      type="button"
                      onClick={() => handleNav('book')}
                      className="group mx-2.5 flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1.5 pr-3 text-left transition hover:border-teal-400/45 hover:bg-teal-400/10"
                    >
                      <span className="h-7 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#071b32]">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            if (e.currentTarget.src !== HERO_IMAGE) {
                              e.currentTarget.src = HERO_IMAGE;
                            }
                          }}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </span>

                      <span className="font-mono text-[9px] font-bold tracking-wider text-teal-300">
                        {item.code}
                      </span>

                      <span className="whitespace-nowrap text-[10px] font-bold tracking-wide text-slate-100">
                        {item.title}
                      </span>

                      <span className="whitespace-nowrap rounded-full bg-orange-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-orange-300">
                        {item.rate}
                      </span>
                    </button>

                    {index !== ANNOUNCEMENTS.length - 1 && (
                      <span className="h-3 w-px bg-white/10" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Information Bar */}
      <div className="hidden border-b border-white/[0.07] bg-[#061426] sm:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-5 text-[11px]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-teal-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
              </span>
              24/7 Dispatch Desk Active
            </span>

            <span className="hidden text-slate-400 md:inline">
              48-State Coverage
              <span className="mx-2 text-orange-500">•</span>
              Non-Forced Dispatch
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-slate-300">
            <a href="tel:+18005550194" className="transition hover:text-orange-400">
              +1 (800) 555-0194
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="mailto:dispatch@nexoralogistics.com"
              className="transition hover:text-teal-400"
            >
              dispatch@nexoralogistics.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex shrink-0 items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-teal-400/30 bg-white/5 shadow-lg shadow-teal-950/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-orange-400/70">
            <img
              src="/images/logu.png"
              alt="Nexora Logistics Logo"
              className="block h-full w-full object-contain"
            />
          </span>

          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-white">
              Nexora <span className="text-teal-400">Logistics</span>
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
              Freight Command
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-teal-400/10 text-teal-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-orange-500" />
                )}
              </button>
            );
          })}

          <div className="ml-3 border-l border-white/10 pl-4">
            <button
              type="button"
              onClick={() => handleNav('book')}
              className={`group flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-200 ${
                currentPage === 'book'
                  ? 'bg-orange-600 ring-2 ring-orange-400/30'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:-translate-y-0.5 hover:from-orange-400 hover:to-orange-500'
              }`}
            >
              Book a Load
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl text-white transition hover:border-teal-400/50 hover:bg-teal-400/10 md:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#071b32] px-5 pb-6 pt-4 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-teal-400/10 text-teal-300 ring-1 ring-teal-400/20'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleNav('book')}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
            >
              Book a Load <span>→</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
            <a href="tel:+18005550194" className="font-medium transition hover:text-orange-400">
              +1 (800) 555-0194
            </a>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              24/7 Live Desk
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}